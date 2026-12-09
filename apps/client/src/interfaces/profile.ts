import type { AdminProfile, PersonalityFlag, PersonalityOption } from './admin-profile.ts';

/**
 * The cat profile as the API sends and receives it (nested).
 * The UI works with the flat AdminProfile; the parts below are derived from it so the two stay in sync.
 */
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

type TopLevelKey = 'animalId' | 'images' | 'listingTitle' | 'listingDescription';
type PersonalityKey = PersonalityFlag | PersonalityOption;

export type MainInfoDto = Omit<AdminProfile, TopLevelKey | PersonalityKey>;

/** `description` here is unused by the API (always ''); the cat's description lives in mainInfo. */
export type PersonalityInfoDto = Pick<AdminProfile, PersonalityKey> & { description: string };
