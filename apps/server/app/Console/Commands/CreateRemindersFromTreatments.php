<?php

namespace App\Console\Commands;

use App\Console\TransactionalCommand;
use App\Models\Animal;
use App\Models\Reminder;
use App\Models\Treatment;
use App\Services\TreatmentService;
use Carbon\Carbon;

class CreateRemindersFromTreatments extends TransactionalCommand
{
    protected $signature = 'command:reminders:create-from-treatments';
    protected $description = 'Create reminders for treatments whose next visit date is approaching or that are missing';

    /**
     * treatment_type => [reminder type, how long before next_visit_date the reminder is created].
     */
    private const TREATMENT_REMINDERS = [
        TreatmentService::COMPLEX_VACCINE      => ['type' => 'VAC',        'lead' => '1 month'],
        TreatmentService::RABIES_VACCINE       => ['type' => 'RABIES-VAC', 'lead' => '1 month'],
        TreatmentService::DEWORMING_MEDICATION => ['type' => 'DEWORM',     'lead' => '1 month'],
    ];

    private int $created = 0;
    private int $renewed = 0;

    public function handle(): int
    {
        $now = Carbon::now();

        $animals = Animal::with(['treatments' => fn ($query) => $query
            ->where('active', true)
            ->whereNotNull('next_visit_date')
            ->whereIn('treatment_type', array_keys(self::TREATMENT_REMINDERS)),
        ])->get();

        foreach ($animals as $animal) {
            foreach (self::TREATMENT_REMINDERS as $treatmentType => $config) {
                /** @var Treatment|null $treatment */
                $treatment = $animal->treatments->firstWhere('treatment_type', $treatmentType);

                if ($treatment === null) {
                    $this->createMissingTreatmentReminder($animal->id, $config['type'], $now);
                    continue;
                }

                $dueDate = Carbon::parse($treatment->next_visit_date);

                if ($now->lt($dueDate->copy()->sub($config['lead']))) {
                    continue;
                }

                $this->upsertReminder($animal->id, $config['type'], $dueDate);
            }
        }

        $this->info("Reminders: {$this->created} created, {$this->renewed} renewed.");

        return self::SUCCESS;
    }

    /**
     * The animal has no known treatment of this type: it is due now.
     * An existing reminder is left untouched so its due date doesn't move forward on every run.
     */
    private function createMissingTreatmentReminder(int $animalId, string $type, Carbon $now): void
    {
        $reminder = Reminder::firstOrCreate(
            ['animal_id' => $animalId, 'type' => $type],
            ['due_date' => $now->copy()->startOfDay()],
        );

        if ($reminder->wasRecentlyCreated) {
            $this->created++;
        }
    }

    private function upsertReminder(int $animalId, string $type, Carbon $dueDate): void
    {
        // reminders are unique per (animal_id, type), so one row is reused across cycles.
        $reminder = Reminder::firstOrNew(['animal_id' => $animalId, 'type' => $type]);

        if (!$reminder->exists) {
            $reminder->due_date = $dueDate;
            $reminder->save();
            $this->created++;
            return;
        }

        // Same cycle: keep the reminder as is (including its completion state).
        if ($reminder->due_date && $reminder->due_date->eq($dueDate)) {
            return;
        }

        // A new visit moved the next visit date: start a new cycle.
        $reminder->due_date = $dueDate;
        $reminder->completed_date = null;
        $reminder->save();
        $this->renewed++;
    }
}
