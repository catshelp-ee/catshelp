<?php

namespace App\DTOs;

use Carbon\Carbon;
use App\Models\Reminder;

readonly class ReminderDTO
{
    public function __construct(
        public int $id,
        public int $animal_id,
        public string $message,
        public string $assignee,
        public ?\DateTime $completed_date,
        public \DateTime $due_date,
        public string $action_label,
        public string $action_redirect,
    ) {}

    public static function vaccinationModel(Reminder $reminder, string $animalName): ?self
    {
        $date = Carbon::parse($reminder->due_date);

        if (Carbon::now() <= $date->subYear()) {
            return null;
        }

        return new self(
            id: $reminder->id,
            animal_id: $reminder->animal_id,
            assignee: $animalName,
            message: "Broneeri veterinaari juures vaktsineerimise aeg",
            completed_date: $reminder->completed_date,
            due_date: $reminder->due_date,
            action_label: "Broneeri aeg",
            action_redirect: "https://www.petcity.ee",
        );
    }

    public static function dewormingModel(Reminder $reminder, string $animalName): ?self
    {
        $date = Carbon::parse($reminder->due_date);

        if (Carbon::now() <= $date->subMonths(2)) {
            return null;
        }

        return new self(
            id: $reminder->id,
            animal_id: $reminder->animal_id,
            assignee: $animalName,
            message: "Anna 2 nädalat enne vaktsineerimist ussirohi",
            completed_date: $reminder->completed_date,
            due_date: $reminder->due_date,
            action_label: "Juhend",
            action_redirect: "https://docs.google.com/document/d/1fJeYtNlLr8Bw_XJ18tr0bQcuupCYtaQAtK2Yfs7LhQo/edit?usp=sharing",
        );
    }


    public static function rabiesVaccinationModel(Reminder $reminder, string $animalName): ?self
    {
        $date = Carbon::parse($reminder->due_date);

        if (Carbon::now() <= $date->subYear()) {
            return null;
        }

        return new self(
            id: $reminder->id,
            animal_id: $reminder->animal_id,
            assignee: $animalName,
            message: "Broneeri veterinaari juures marutaudi vaktsineerimise aeg",
            completed_date: $reminder->completed_date,
            due_date: $reminder->due_date,
            action_label: "Broneeri aeg",
            action_redirect: "https://www.petcity.ee",
        );
    }


    public static function fromModel(Reminder $reminder, string $animalName): ?self
    {
        $date = Carbon::parse($reminder->due_date);

        if ($reminder->completed_date != null && Carbon::now() >= Carbon::parse($reminder->completed_date)->addWeeks(2)) {
            return null;
        }

        switch ($reminder->type) {
            case 'VAC':
                return self::vaccinationModel($reminder, $animalName);
            case 'RABIES-VAC':
                return self::rabiesVaccinationModel($reminder, $animalName);
            case 'DEWORM':
                return self::dewormingModel($reminder, $animalName);
        }
        return null;
    }
}