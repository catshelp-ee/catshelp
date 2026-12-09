<?php

namespace App\Services;

use App\DTOs\Animal\AnimalProfileDTO;
use App\DTOs\Animal\AnimalProfileImageDTO;
use App\DTOs\Animal\AnimalSearchCriteriaDTO;
use App\DTOs\Animal\AnimalSummaryDTO;
use App\DTOs\ReminderDTO;
use App\Models\Animal;
use App\Models\File;
use App\Models\Reminder;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Carbon\Carbon;


class AnimalService
{
    public static function getProfiles()
    {
        $animals = Animal::with(['files', 'rescues', 'fosterHomes.user', 'treatments', 'reminders'])->get();
        $dtos = [];
        foreach ($animals as $animal) {
            $dtos[] = AnimalSummaryDTO::fromModel($animal);
        }
        return $dtos;
    }

    public static function getProfile(int $id)
    {
        $animal = Animal::find($id);
        if (!$animal) {
            return null;
        }
        return AnimalProfileDTO::fromModel($animal, self::getImages($animal));
    }

    public static function getProfileImageFile(int $animalId): ?File
    {
        return File::where('animal_id', $animalId)->where('type', 'profile')->first();
    }

    private static function getImages(Animal $animal): array
    {
        $result = [];
        foreach ($animal->files()->get() as $file) {
            $contents = Storage::get("images/{$file->uuid}.{$file->extension}");
            if ($contents === null) {
                continue;
            }
            $imageData = "data:image/{$file->extension};base64," . base64_encode($contents);
            $result[] = new AnimalProfileImageDTO(
                id: $file->id,
                data: $imageData,
                type: $file->type ?? 'image',
            );
        }
        return $result;
    }

    public static function updateProfile(array $data)
    {
        $animal = Animal::find($data['animalId']);
        if (!$animal) {
            throw new \Exception('Animal not found');
        }

        $animal->name = $data['mainInfo']['name'];
        $animal->birthday = $data['mainInfo']['birthDate'];
        $animal->profile_title = $data['mainInfo']['name'];
        $animal->status = $data['mainInfo']['status'];
        $animal->chip_number = $data['mainInfo']['microchip'];
        $animal->chip_registered_with_us = $data['mainInfo']['chipRegisteredWithUs'];
        $animal->description = $data['mainInfo']['description'];
        $animal->requirements_for_new_family = $data['mainInfo']['specialRequirementsForNewFamily'];
        $animal->additional_notes = $data['mainInfo']['additionalNotes'];
        $animal->chronic_conditions = $data['mainInfo']['chronicConditions'];
        $animal->time_in_care = $data['mainInfo']['fosterStayDuration'] ?? null;
        $animal->listing_title = $data['listingTitle'] ?? null;
        $animal->listing_description = $data['listingDescription'] ?? null;
        $animal->coat_color = Animal::normalizeOption($data['mainInfo']['coatColor'] ?? null);
        $animal->coat_length = Animal::normalizeOption($data['mainInfo']['coatLength'] ?? null);
        $animal->gender = Animal::normalizeOption($data['mainInfo']['gender'] ?? null);
        $animal->spayed_neutered = Animal::normalizeOption($data['mainInfo']['spayedOrNeutered'] ?? null);
        $animal->location_type = Animal::normalizeOption($data['mainInfo']['locationType'] ?? null);
        $animal->care_status = Animal::normalizeOption($data['mainInfo']['careStatus'] ?? null);
        $animal->town = self::text($data['mainInfo']['town'] ?? null);
        $animal->image_link = self::text($data['mainInfo']['imageLink'] ?? null);
        $animal->cat_room_arrival_date = self::date($data['mainInfo']['catRoomArrivalDate'] ?? null);
        $animal->adoption_date = self::date($data['mainInfo']['adoptionDate'] ?? null);
        $animal->find_location_details = self::text($data['mainInfo']['findLocationDetails'] ?? null);
        $animal->last_on_facebook = self::date($data['mainInfo']['lastOnFacebook'] ?? null);
        $animal->last_on_website = self::date($data['mainInfo']['lastOnWebsite'] ?? null);
        $animal->other_notes = self::text($data['mainInfo']['otherNotes'] ?? null);

        $personalityInfo = $data['personalityInfo'] ?? [];

        foreach (Animal::PERSONALITY_FLAGS as $key => $column) {
            $animal->{$column} = (bool) ($personalityInfo[$key] ?? false);
        }

        foreach (Animal::PERSONALITY_OPTIONS as $key => $column) {
            $animal->{$column} = Animal::normalizeOption($personalityInfo[$key] ?? null);
        }

        $animal->save();

        // rank_nr is not updated here: the Google Sheets sync matches rescues by it.
        $animal->rescues()->first()?->update([
            'location_notes' => $data['mainInfo']['rescueStory'] ?? null,
            'rescue_date' => self::date($data['mainInfo']['rescueDate'] ?? null),
            'address' => self::text($data['mainInfo']['findLocation'] ?? null),
        ]);

        self::saveTreatments($animal, $data['mainInfo']);
        self::saveImages($animal, $data['images'] ?? []);

        return AnimalProfileDTO::fromModel($animal, self::getImages($animal));
    }

    /**
     * Profile fields per treatment. A treatment without a next-date field gets the visit date + 1 year,
     * as the Google Sheets sync does.
     */
    private const TREATMENT_FIELDS = [
        'COMPLEX_VACCINE' => ['name' => 'complexVaccineName', 'date' => 'complexVaccineDate', 'next' => 'nextComplexVaccineDate'],
        'RABIES_VACCINE' => ['name' => 'rabiesVaccineName', 'date' => 'rabiesVaccineDate', 'next' => 'nextRabiesVaccineDate'],
        'DEWORMING_MEDICATION' => ['name' => 'dewormingName', 'date' => 'lastDewormingDate', 'next' => null],
    ];

    private static function saveTreatments(Animal $animal, array $mainInfo): void
    {
        foreach (self::TREATMENT_FIELDS as $treatmentName => $fields) {
            $productName = self::text($mainInfo[$fields['name']] ?? null);
            $visitDate = self::date($mainInfo[$fields['date']] ?? null);

            $treatment = $animal->treatments()->firstOrNew(['treatment_name' => $treatmentName]);
            if (!$treatment->exists && !$productName && !$visitDate && !($fields['next'] && ($mainInfo[$fields['next']] ?? null))) {
                continue;
            }

            $visitChanged = $visitDate?->format('Y-m-d') !== $treatment->visit_date?->format('Y-m-d');
            $treatment->product_name = $productName;
            $treatment->visit_date = $visitDate;

            if ($fields['next']) {
                $nextDate = self::date($mainInfo[$fields['next']] ?? null);
                $treatment->next_visit_date = $nextDate ?? $visitDate?->copy()->addYear();
            } elseif ($visitChanged) {
                $treatment->next_visit_date = $visitDate?->copy()->addYear();
            }

            if (!$treatment->exists) {
                $treatment->active = true;
            }
            $treatment->save();
        }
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

    private static function saveImages(Animal $animal, array $images): void
    {
        $existingFiles = $animal->files()->get();
        $existingIds = $existingFiles->pluck('id')->toArray();
        $updatedIds = collect($images)->pluck('id')->filter()->toArray();

        self::updateProfileImage($existingFiles, $images);

        $newImages = array_filter($images, fn($img) => !in_array($img['id'] ?? 0, $existingIds));
        self::saveNewImages($newImages, $animal->id);

        $removedFiles = $existingFiles->filter(fn($file) => !in_array($file->id, $updatedIds));
        self::deleteRemovedImages($removedFiles);
    }

    private static function saveNewImages(array $newImages, int $animalId): void
    {
        foreach ($newImages as $image) {
            $base64 = preg_replace('/^data:image\/\w+;base64,/', '', $image['data']);
            if (!preg_match('/^[-A-Za-z0-9+\/]*={0,3}$/', $base64)) {
                throw new \InvalidArgumentException('Invalid base64 image data');
            }
            $uuid = (string) Str::uuid();
            Storage::put("images/{$uuid}.jpg", base64_decode($base64));

            File::create([
                'animal_id' => $animalId,
                'uuid' => $uuid,
                'extension' => 'jpg',
                'type' => $image['type'] ?? 'image',
            ]);
        }
    }

    private static function updateProfileImage(\Illuminate\Support\Collection $existingFiles, array $newImages): void
    {
        $oldProfileFile = $existingFiles->firstWhere('type', 'profile');
        $newProfileImage = collect($newImages)->firstWhere('type', 'profile');

        if ($oldProfileFile && (!$newProfileImage || $oldProfileFile->id !== ($newProfileImage['id'] ?? null))) {
            $oldProfileFile->type = 'image';
            $oldProfileFile->save();
        }

        if ($newProfileImage && ($newProfileImage['id'] ?? 0) !== 0 && (!$oldProfileFile || $oldProfileFile->id !== $newProfileImage['id'])) {
            $newProfileFile = $existingFiles->firstWhere('id', $newProfileImage['id']);
            if ($newProfileFile) {
                $newProfileFile->type = 'profile';
                $newProfileFile->save();
            }
        }
    }

    private static function deleteRemovedImages(\Illuminate\Support\Collection $removedFiles): void
    {
        foreach ($removedFiles as $file) {
            Storage::delete("images/{$file->uuid}.jpg");
            $file->delete();
        }
    }

    public static function findAnimal(AnimalSearchCriteriaDTO $criteria)
    {
        $query = Animal::query();

        if (!empty($criteria->name)) {
            $query->where('name', 'like', '%' . $criteria->name . '%');
        }

        if (!empty($criteria->chipNumber)) {
            $query->where('chip_number', $criteria->chipNumber);
        }

        $animal = $query->first();
        if ($animal)
        {
            return AnimalProfileDTO::fromModel($animal);
        }
        return null;
    }

    public static function getReminders(int $id)
    {
        $reminders = Reminder::with('animal')->where('animal_id', $id)->get();

        return self::groupReminders($reminders);
    }

    /**
     * Group reminders into today / soon / later / completed buckets.
     * Each reminder must have its `animal` relation available.
     */
    public static function groupReminders(iterable $reminders): array
    {
        $now = Carbon::now()->startOfDay();

        $grouped = [
            'today' => [],
            'soon' => [],
            'later' => [],
            'completed' => [],
        ];

        foreach ($reminders as $reminder) {

            $model = ReminderDTO::fromModel($reminder, $reminder->animal?->name ?? '');

            if ($model == null){
                continue;
            }

            $twoWeeksAgo = Carbon::parse($reminder->due_date)->subWeeks(2)->startOfDay();

            // completed always wins
            if (!empty($reminder->completed_date)) {
                $grouped['completed'][] = $model;
                continue;
            }

            $date = Carbon::parse($reminder->due_date);

            // today or past → today
            if ($date <= $now) {
                $grouped['today'][] = $model;
                continue;
            }

            // within 2 weeks → soon
            if ($twoWeeksAgo <= $now && $now <= $date ) {
                $grouped['soon'][] = $model;
                continue;
            }

            // more than 2 weeks → later
            $grouped['later'][] = $model;
        }

        return $grouped;
    }

    public static function updateReminder(int $id, array $data)
    {
        $reminder = Reminder::findOrFail($id);

        // If marking as completed, auto-set timestamp if not provided
        if (isset($data['completed_date']) && !$data['completed_date']) {
            $data['completed_date'] = Carbon::now();
        }

        // Optional: enforce completion logic
        if (!empty($data['completed_date']) && !$reminder->completed_date) {
            $data['completed_date'] = Carbon::now();
        }

        $reminder->update($data);

        return $reminder->fresh();
    }

}
