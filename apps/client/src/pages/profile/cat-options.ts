import moment from 'moment';

// Option values as stored in the DB (UPPER_SNAKE_CASE, see Animal::normalizeOption).
export const genderOptions = ['ISANE', 'EMANE'];
export const furLengthOptions = ['LÜHIKARVALINE', 'POOLPIKK_KARV', 'PIKAKARVALINE'];
export const yesNoOptions = ['JAH', 'EI'];
export const locationTypeOptions = ['HOIUKODU', 'KASSITUBA', 'ÕUES'];
export const careStatusOptions = ['HOIUKODUS', 'KLIINIKUS', 'PROOVIKODUS', 'RAVI_POOLELI'];
// Product names are stored as written.
export const complexVaccineOptions = ['Feligen CRP', 'Versifel CVR', 'Nobivac Tricat Trio'];
export const rabiesVaccineOptions = ['Feligen R', 'Biocan R', 'Versiguard', 'Rabisin Multi', 'Rabisin R', 'Rabigen Mono', 'Purevax RCP'];

export const careStatusStyle: Record<string, string> = {
    HOIUKODUS: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    KLIINIKUS: 'bg-red-50 text-red-700 border-red-200',
    PROOVIKODUS: 'bg-blue-50 text-blue-700 border-blue-200',
    PÄRISKODUS: 'bg-purple-50 text-purple-700 border-purple-200',
    RAVI_POOLELI: 'bg-amber-50 text-amber-800 border-amber-200',
};

/** Radix Select can't use '' as an item value, so "no value" gets its own sentinel. */
export const NONE = '__none__';

export const getCategoryKey = (birthDate: Date | string | null): string | null => {
    const birth = moment(birthDate);
    if (!birthDate || !birth.isValid()) {
        return null;
    }
    return moment().diff(birth, 'months') < 12 ? 'catDetails.under1Year' : 'catDetails.over1Year';
};
