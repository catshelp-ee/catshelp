/** The cat profile as the API sends and receives it (nested). The UI works with the flat AdminProfile. */
export interface Profile {
    animalId: number;
    images: ImageDto[];
    listingTitle: string;
    listingDescription: string;
    mainInfo: MainInfoDto;
    personalityInfo: PersonalityInfoDto;
}

export interface ImageDto {
    id: number;
    data: string;
    type: string;
}

interface MainInfoDto {
    name: string;
    rankNr: string;
    status: string;
    locationType: string;
    town: string;
    fosterHomeName: string;
    contractSigned: boolean | null;
    indoorCat: boolean | null;
    birthDate: Date | string | null;
    gender: string;
    coatColor: string;
    coatLength: string;
    microchip: string;
    chipRegisteredWithUs: boolean;
    imageLink: string;
    additionalNotes: string;
    rescueDate: Date | string | null;
    catRoomArrivalDate: string | null;
    adoptionDate: string | null;
    location: string;
    findLocationDetails: string;
    lastOnFacebook: string | null;
    lastOnWebsite: string | null;
    fosterStayDuration: string;
    rescueStory: string;
    complexVaccineName: string;
    complexVaccineDate: string | null;
    nextComplexVaccineDate: string | null;
    rabiesVaccineName: string;
    rabiesVaccineDate: string | null;
    nextRabiesVaccineDate: string | null;
    spayedOrNeutered: string;
    dewormingName: string;
    lastDewormingDate: string | null;
    chronicConditions: string;
    otherNotes: string;
    description: string;
    specialRequirementsForNewFamily: string;
}

export interface PersonalityInfoDto {
    bold: boolean;
    shy: boolean;
    active: boolean;
    veryActive: boolean;
    calm: boolean;
    friendly: boolean;
    grumpy: boolean;
    vocal: boolean;
    dislikesTouching: boolean;
    sociable: boolean;
    aloof: boolean;
    goodAppetite: boolean;
    curious: boolean;
    playful: boolean;
    stressed: boolean;
    sensitive: boolean;
    peaceful: boolean;
    selfish: boolean;
    hisses: boolean;
    beingOnLap: boolean;
    sleepsCuddling: boolean;
    likesPetting: boolean;
    likesAttention: boolean;
    likesPlayingWithPeople: boolean;
    likesPlayingAlone: boolean;
    usesLitterbox: boolean;
    usesScratchingpost: boolean;
    selectiveWithFood: boolean;
    adaptable: boolean;
    scratchesFurniture: boolean;
    trusting: boolean;
    description: string;
    attitudeTowardsCats: string;
    attitudeTowardsDogs: string;
    attitudeTowardsChildren: string;
    suitabilityForIndoorOrOutdoor: string;
}
