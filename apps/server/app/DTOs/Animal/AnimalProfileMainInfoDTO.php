<?php

namespace App\DTOs\Animal;

use App\Models\Animal;
use App\Services\TreatmentService;

readonly class AnimalProfileMainInfoDTO
{
    public function __construct(
        public ?string $name,
        public string $rankNr,
        public ?\DateTime $birthDate,
        public ?\DateTime $rescueDate,
        public string $gender,
        public string $coatColor,
        public string $coatLength,
        public string $findLocation,
        public string $microchip,
        public string $fosterStayDuration,
        public string $chronicConditions,
        public string $description,
        public string $rescueStory,
        public string $status,
        public bool $chipRegisteredWithUs,
        public string $specialRequirementsForNewFamily,
        public string $additionalNotes,
        public string $spayedOrNeutered,
        public string $locationType,
        public string $town,
        /** Read-only: name of the current foster home's user. */
        public string $fosterHomeName,
        public string $careStatus,
        public string $imageLink,
        public ?string $catRoomArrivalDate,
        public ?string $adoptionDate,
        public string $findLocationDetails,
        public ?string $lastOnFacebook,
        public ?string $lastOnWebsite,
        public string $otherNotes,
        public string $complexVaccineName,
        public ?string $complexVaccineDate,
        public ?string $nextComplexVaccineDate,
        public string $rabiesVaccineName,
        public ?string $rabiesVaccineDate,
        public ?string $nextRabiesVaccineDate,
        public string $dewormingName,
        public ?string $lastDewormingDate,
    ) {}

    public static function fromModel(Animal $animal): self
    {
        $animalRescue = $animal->rescues()->first();
        // Same pick as AnimalSummaryDTO, so the list and the profile show the same foster home.
        $fosterHome = $animal->fosterHomes()->with('user')->first();
        $treatments = TreatmentService::byType($animal);
        $complexVaccine = $treatments->get(TreatmentService::COMPLEX_VACCINE);
        $rabiesVaccine = $treatments->get(TreatmentService::RABIES_VACCINE);
        $deworming = $treatments->get(TreatmentService::DEWORMING_MEDICATION);

        return new self(
            name: $animal->name,
            rankNr: $animalRescue?->rank_nr ?? '',
            birthDate: $animal->birthday,
            rescueDate: $animalRescue?->rescue_date ?? null,
            gender: $animal->gender ?? '',
            coatColor: $animal->coat_color ?? '',
            coatLength: $animal->coat_length ?? '',
            findLocation: $animalRescue?->address ?? '',
            microchip: $animal->chip_number ?? '',
            fosterStayDuration: $animal->time_in_care ?? '',
            chronicConditions: $animal->chronic_conditions ?? '',
            description: $animal->description ?? '',
            rescueStory: $animalRescue?->location_notes ?? '',
            status: $animal->status ?? '',
            chipRegisteredWithUs: $animal->chip_registered_with_us ?? false,
            specialRequirementsForNewFamily: $animal->requirements_for_new_family ?? '',
            additionalNotes: $animal->additional_notes ?? '',
            spayedOrNeutered: $animal->spayed_neutered ?? '',
            locationType: $animal->location_type ?? '',
            town: $animal->town ?? '',
            fosterHomeName: $fosterHome?->user?->full_name ?? '',
            careStatus: $animal->care_status ?? '',
            imageLink: $animal->image_link ?? '',
            catRoomArrivalDate: $animal->cat_room_arrival_date?->format('Y-m-d'),
            adoptionDate: $animal->adoption_date?->format('Y-m-d'),
            findLocationDetails: $animal->find_location_details ?? '',
            lastOnFacebook: $animal->last_on_facebook?->format('Y-m-d'),
            lastOnWebsite: $animal->last_on_website?->format('Y-m-d'),
            otherNotes: $animal->other_notes ?? '',
            complexVaccineName: $complexVaccine?->treatment_name ?? '',
            complexVaccineDate: self::date($complexVaccine?->visit_date),
            nextComplexVaccineDate: self::date($complexVaccine?->next_visit_date),
            rabiesVaccineName: $rabiesVaccine?->treatment_name ?? '',
            rabiesVaccineDate: self::date($rabiesVaccine?->visit_date),
            nextRabiesVaccineDate: self::date($rabiesVaccine?->next_visit_date),
            dewormingName: $deworming?->treatment_name ?? '',
            lastDewormingDate: self::date($deworming?->visit_date),
        );
    }

    private static function date(?\DateTimeInterface $date): ?string
    {
        return $date?->format('Y-m-d');
    }
}
