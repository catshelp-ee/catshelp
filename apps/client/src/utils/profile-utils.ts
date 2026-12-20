import type { AdminProfile } from '@interfaces/admin-profile.ts';
import type { Profile } from '@interfaces/profile.ts';

/** API shape -> flat AdminProfile. */
export const toAdminProfile = (profile: Profile): AdminProfile => {
    // personalityInfo.description is unused by the API; the cat's description is mainInfo.description.
    const { mainInfo, personalityInfo, ...topLevel } = profile;
    const { description: _unused, ...personality } = personalityInfo;
    return { ...topLevel, ...mainInfo, ...personality };
};

/** Flat AdminProfile -> API shape. */
export const toProfileDto = (cat: AdminProfile): Profile => ({
    animalId: cat.animalId,
    images: cat.images,
    listingTitle: cat.listingTitle,
    listingDescription: cat.listingDescription,
    mainInfo: {
        name: cat.name,
        rankNr: cat.rankNr,
        status: cat.status,
        locationType: cat.locationType,
        town: cat.town,
        fosterHomeName: cat.fosterHomeName,
        contractSigned: cat.contractSigned,
        indoorCat: cat.indoorCat,
        birthDate: cat.birthDate,
        gender: cat.gender,
        coatColor: cat.coatColor,
        coatLength: cat.coatLength,
        microchip: cat.microchip,
        chipRegisteredWithUs: cat.chipRegisteredWithUs,
        imageLink: cat.imageLink,
        additionalNotes: cat.additionalNotes,
        rescueDate: cat.rescueDate,
        catRoomArrivalDate: cat.catRoomArrivalDate,
        adoptionDate: cat.adoptionDate,
        location: cat.location,
        findLocationDetails: cat.findLocationDetails,
        lastOnFacebook: cat.lastOnFacebook,
        lastOnWebsite: cat.lastOnWebsite,
        fosterStayDuration: cat.fosterStayDuration,
        rescueStory: cat.rescueStory,
        complexVaccineName: cat.complexVaccineName,
        complexVaccineDate: cat.complexVaccineDate,
        nextComplexVaccineDate: cat.nextComplexVaccineDate,
        rabiesVaccineName: cat.rabiesVaccineName,
        rabiesVaccineDate: cat.rabiesVaccineDate,
        nextRabiesVaccineDate: cat.nextRabiesVaccineDate,
        spayedOrNeutered: cat.spayedOrNeutered,
        dewormingName: cat.dewormingName,
        lastDewormingDate: cat.lastDewormingDate,
        chronicConditions: cat.chronicConditions,
        otherNotes: cat.otherNotes,
        description: cat.description,
        specialRequirementsForNewFamily: cat.specialRequirementsForNewFamily,
    },
    personalityInfo: {
        bold: cat.bold,
        shy: cat.shy,
        active: cat.active,
        veryActive: cat.veryActive,
        calm: cat.calm,
        friendly: cat.friendly,
        grumpy: cat.grumpy,
        vocal: cat.vocal,
        dislikesTouching: cat.dislikesTouching,
        sociable: cat.sociable,
        aloof: cat.aloof,
        goodAppetite: cat.goodAppetite,
        curious: cat.curious,
        playful: cat.playful,
        stressed: cat.stressed,
        sensitive: cat.sensitive,
        peaceful: cat.peaceful,
        selfish: cat.selfish,
        hisses: cat.hisses,
        beingOnLap: cat.beingOnLap,
        sleepsCuddling: cat.sleepsCuddling,
        likesPetting: cat.likesPetting,
        likesAttention: cat.likesAttention,
        likesPlayingWithPeople: cat.likesPlayingWithPeople,
        likesPlayingAlone: cat.likesPlayingAlone,
        usesLitterbox: cat.usesLitterbox,
        usesScratchingpost: cat.usesScratchingpost,
        selectiveWithFood: cat.selectiveWithFood,
        adaptable: cat.adaptable,
        scratchesFurniture: cat.scratchesFurniture,
        trusting: cat.trusting,
        attitudeTowardsCats: cat.attitudeTowardsCats,
        attitudeTowardsDogs: cat.attitudeTowardsDogs,
        attitudeTowardsChildren: cat.attitudeTowardsChildren,
        suitabilityForIndoorOrOutdoor: cat.suitabilityForIndoorOrOutdoor,
        // Unused by the API; the cat's description is mainInfo.description.
        description: '',
    },
});

/** Readable form of a stored option value: the server keeps them UPPER_SNAKE (HALL_VALGEGA -> HALL VALGEGA). */
export const formatOptionValue = (value: string | null | undefined): string => (value ?? '').replace(/_/g, ' ');

/** Compares two profiles. Images are compared by reference: they hold large base64 strings. */
export const isProfileDirty = (current: AdminProfile | null, saved: AdminProfile | null): boolean => {
    if (!current || !saved || current === saved) {
        return false;
    }
    const { images: currentImages, ...currentRest } = current;
    const { images: savedImages, ...savedRest } = saved;
    if (currentImages.length !== savedImages.length || currentImages.some((img, i) => img !== savedImages[i])) {
        return true;
    }
    return JSON.stringify(currentRest) !== JSON.stringify(savedRest);
};
