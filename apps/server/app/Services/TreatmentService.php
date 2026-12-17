<?php

namespace App\Services;

use App\Models\Animal;
use App\Models\Treatment;
use Carbon\Carbon;
use Illuminate\Support\Collection;

class TreatmentService
{
    public const COMPLEX_VACCINE = 'COMPLEX_VACCINE';
    public const RABIES_VACCINE = 'RABIES_VACCINE';
    public const DEWORMING_MEDICATION = 'DEWORMING_MEDICATION';

    /**
     * Time from a treatment's visit to the next one. next_visit_date is always derived from this,
     * never set directly. Keep the vaccine interval in sync with the client (cat-health-info.tsx).
     */
    private const INTERVALS = [
        self::COMPLEX_VACCINE => '2 years',
        self::RABIES_VACCINE => '2 years',
        self::DEWORMING_MEDICATION => '1 year',
    ];

    /**
     * Profile (mainInfo) keys per treatment type: the product given and the visit date.
     */
    private const PROFILE_FIELDS = [
        self::COMPLEX_VACCINE => ['name' => 'complexVaccineName', 'date' => 'complexVaccineDate'],
        self::RABIES_VACCINE => ['name' => 'rabiesVaccineName', 'date' => 'rabiesVaccineDate'],
        self::DEWORMING_MEDICATION => ['name' => 'dewormingName', 'date' => 'lastDewormingDate'],
    ];

    /**
     * The animal's treatments keyed by treatment_type.
     *
     * @return Collection<string, Treatment>
     */
    public static function byType(Animal $animal): Collection
    {
        return $animal->treatments()->get()->keyBy('treatment_type');
    }

    public static function nextVisitDate(string $treatmentType, ?Carbon $visitDate): ?Carbon
    {
        return $visitDate?->copy()->add(self::INTERVALS[$treatmentType]);
    }

    /**
     * Saves the product names and visit dates from a profile update. Next visit dates are derived.
     */
    public static function saveFromProfile(Animal $animal, array $mainInfo): void
    {
        foreach (self::PROFILE_FIELDS as $treatmentType => $fields) {
            $treatmentName = self::text($mainInfo[$fields['name']] ?? null);
            $visitDate = self::date($mainInfo[$fields['date']] ?? null);

            $treatment = $animal->treatments()->firstOrNew(['treatment_type' => $treatmentType]);
            if (!$treatment->exists && !$treatmentName && !$visitDate) {
                continue;
            }

            $treatment->treatment_name = $treatmentName;
            $treatment->visit_date = $visitDate;
            $treatment->next_visit_date = self::nextVisitDate($treatmentType, $visitDate);
            if (!$treatment->exists) {
                $treatment->active = true;
            }
            $treatment->save();
        }
    }

    /**
     * Upserts a treatment from the Google Sheets sync. Without a known visit date the next visit is due now,
     * so a reminder is created for it.
     */
    public static function syncFromSheet(Animal $animal, string $treatmentType, ?Carbon $visitDate): void
    {
        $nextVisitDate = $visitDate ? self::nextVisitDate($treatmentType, $visitDate) : now();

        Treatment::updateOrCreate(
            ['animal_id' => $animal->id, 'treatment_type' => $treatmentType],
            [
                'visit_date' => $visitDate ?? now()->subYear(),
                'next_visit_date' => $nextVisitDate,
                'active' => true,
            ]
        );
    }

    private static function date(?string $value): ?Carbon
    {
        $value = trim($value ?? '');
        if ($value === '') {
            return null;
        }
        try {
            return Carbon::parse($value)->startOfDay();
        } catch (\Exception) {
            return null;
        }
    }

    private static function text(?string $value): ?string
    {
        $value = trim($value ?? '');
        return $value === '' ? null : $value;
    }
}
