import type { ImageDto } from './profile.ts';

/** Personality yes/no traits (checkboxes). */
export type PersonalityFlag =
    // Personality traits
    | 'bold'
    | 'shy'
    | 'active'
    | 'veryActive'
    | 'calm'
    | 'friendly'
    | 'grumpy'
    | 'vocal'
    | 'dislikesTouching'
    | 'sociable'
    | 'aloof'
    | 'goodAppetite'
    | 'curious'
    | 'playful'
    | 'stressed'
    | 'sensitive'
    | 'peaceful'
    | 'selfish'
    | 'hisses'
    // Likes
    | 'beingOnLap'
    | 'sleepsCuddling'
    | 'likesPetting'
    | 'likesAttention'
    | 'likesPlayingWithPeople'
    | 'likesPlayingAlone'
    // Habits
    | 'usesLitterbox'
    | 'usesScratchingpost'
    | 'selectiveWithFood'
    | 'adaptable'
    | 'scratchesFurniture'
    | 'trusting';

/** Personality fields with one selected option (UPPER_SNAKE_CASE value). */
export type PersonalityOption = 'attitudeTowardsCats' | 'attitudeTowardsDogs' | 'attitudeTowardsChildren' | 'suitabilityForIndoorOrOutdoor';

/**
 * Everything about one cat that the profile page shows and edits, in one flat object.
 * The API sends it nested (see Profile); animalsApi converts between the two.
 */
export interface AdminProfile extends Record<PersonalityFlag, boolean>, Record<PersonalityOption, string> {
    animalId: number;
    images: ImageDto[];

    // Listing
    listingTitle: string;
    listingDescription: string;

    // Identification
    name: string;
    /** Read-only: the Google Sheets sync matches rescues by it. */
    rankNr: string;
    status: string;

    // Location & foster home
    locationType: string;
    town: string;
    /** Read-only: not saved by the profile update. */
    fosterHomeName: string;
    careStatus: string;
    contractSigned: boolean | null;
    indoorCat: boolean | null;

    // Basic info
    birthDate: Date | string | null;
    gender: string;
    coatColor: string;
    coatLength: string;
    microchip: string;
    chipRegisteredWithUs: boolean;
    imageLink: string;
    additionalNotes: string;

    // Dates & history ('YYYY-MM-DD' strings unless noted)
    rescueDate: Date | string | null;
    catRoomArrivalDate: string | null;
    adoptionDate: string | null;
    /** Where the cat was found. */
    findLocation: string;
    findLocationDetails: string;
    lastOnFacebook: string | null;
    lastOnWebsite: string | null;
    fosterStayDuration: string;
    rescueStory: string;

    // Health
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

    // Personality & fit (plus the PersonalityFlag / PersonalityOption fields)
    /** A few sentences describing the cat. */
    description: string;
    specialRequirementsForNewFamily: string;
}
