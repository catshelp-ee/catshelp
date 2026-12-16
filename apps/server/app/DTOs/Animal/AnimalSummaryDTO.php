<?php

namespace App\DTOs\Animal;

use App\Models\Animal;
use App\Services\TreatmentService;

readonly class AnimalSummaryDTO
{
    public function __construct(
        public int $id,
        public ?string $name,
        public ?string $profilePicture,
        public ?string $status,
        public ?string $rescueNumber,
        public ?string $birthDate,
        public ?string $fosterHome,
        public ?string $location,
        public ?string $gender,
        public ?bool $sterilised,
        public ?bool $medicalOngoing,
        public ?int $overdueCount,
        public ?int $dueSoonCount,
        public ?string $complexVaccineDate,
        public ?string $coatColor,
        public ?bool $published,
    ) {}

    public static function fromModel(Animal $animal): self
    {
        $profileFile = $animal->files->firstWhere('type', 'profile');
        // The file id in the URL changes with the profile picture, so the browser's cached copy (see AnimalController::profileImage) is not reused.
        $imageData = $profileFile ? "/api/animals/{$animal->id}/profile-image?v={$profileFile->id}" : '';

        $fosterHome = $animal->fosterHomes->first();

        return new self(
            id: $animal->id,
            name: $animal->name,
            profilePicture: $imageData,
            status: $animal->status,
            rescueNumber: $animal->rescues->first()?->rank_nr,
            birthDate: $animal->birthday?->format('Y-m-d'),
            fosterHome: $fosterHome?->user?->full_name,
            location: $fosterHome?->location,
            gender: $animal->gender,
            coatColor: $animal->coat_color,
            sterilised: $animal->spayed_neutered === 'JAH',
            medicalOngoing: false,
            overdueCount: $animal->reminders()->where('due_date', '<', now())->count(),
            dueSoonCount: $animal->reminders()->whereBetween('due_date', [now(), now()->addDays(7)])->count(),
            complexVaccineDate: $animal->treatments->firstWhere('treatment_type', TreatmentService::COMPLEX_VACCINE)?->next_visit_date?->format('Y-m-d'),
            published: false
        );
    }



}
