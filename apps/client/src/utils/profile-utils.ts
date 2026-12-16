import type { AdminProfile, PersonalityFlag, PersonalityOption } from '@interfaces/admin-profile.ts';
import type { Profile } from '@interfaces/profile.ts';
import moment from 'moment';

/** Translation key of the cat's age category, or null without a valid birth date. */
export const getCategoryKey = (birthDate: Date | string | null): string | null => {
    const birth = moment(birthDate);
    if (!birthDate || !birth.isValid()) {
        return null;
    }
    return moment().diff(birth, 'months') < 12 ? 'catDetails.under1Year' : 'catDetails.over1Year';
};

/** Every personalityInfo key; typed as a Record so the compiler flags a missing or unknown key. */
const PERSONALITY_KEYS: Record<PersonalityFlag | PersonalityOption, true> = {
    bold: true,
    shy: true,
    active: true,
    veryActive: true,
    calm: true,
    friendly: true,
    grumpy: true,
    vocal: true,
    dislikesTouching: true,
    sociable: true,
    aloof: true,
    goodAppetite: true,
    curious: true,
    playful: true,
    stressed: true,
    sensitive: true,
    peaceful: true,
    selfish: true,
    hisses: true,
    beingOnLap: true,
    sleepsCuddling: true,
    likesPetting: true,
    likesAttention: true,
    likesPlayingWithPeople: true,
    likesPlayingAlone: true,
    usesLitterbox: true,
    usesScratchingpost: true,
    selectiveWithFood: true,
    adaptable: true,
    scratchesFurniture: true,
    trusting: true,
    attitudeTowardsCats: true,
    attitudeTowardsDogs: true,
    attitudeTowardsChildren: true,
    suitabilityForIndoorOrOutdoor: true,
};

/** API shape -> flat AdminProfile. */
export const toAdminProfile = (profile: Profile): AdminProfile => {
    // personalityInfo.description is unused by the API; the cat's description is mainInfo.description.
    const { mainInfo, personalityInfo, ...topLevel } = profile;
    const { description: _unused, ...personality } = personalityInfo;
    return { ...topLevel, ...mainInfo, ...personality };
};

/** Flat AdminProfile -> API shape. */
export const toProfileDto = (cat: AdminProfile): Profile => {
    const { animalId, images, listingTitle, listingDescription, ...rest } = cat;
    const mainInfo: Record<string, unknown> = {};
    const personalityInfo: Record<string, unknown> = { description: '' };

    for (const [key, value] of Object.entries(rest)) {
        if (key in PERSONALITY_KEYS) {
            personalityInfo[key] = value;
        } else {
            mainInfo[key] = value;
        }
    }

    return {
        animalId,
        images,
        listingTitle,
        listingDescription,
        mainInfo: mainInfo as Profile['mainInfo'],
        personalityInfo: personalityInfo as Profile['personalityInfo'],
    };
};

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
