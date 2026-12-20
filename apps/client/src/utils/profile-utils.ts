import moment from 'moment';

/** Translation key of the cat's age category, or null without a valid birth date. */
export const getCategoryKey = (birthDate: Date | string | null): string | null => {
    const birth = moment(birthDate);
    if (!birthDate || !birth.isValid()) {
        return null;
    }
    return moment().diff(birth, 'months') < 12 ? 'catDetails.under1Year' : 'catDetails.over1Year';
};

/** Readable form of a stored option value: the server keeps them UPPER_SNAKE (HALL_VALGEGA -> HALL VALGEGA). */
export const formatOptionValue = (value: string | null | undefined): string => (value ?? '').replace(/_/g, ' ');
