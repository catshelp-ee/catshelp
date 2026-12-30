import moment from 'moment';

export const isOlderThanOneYear = (birthDate: Date | string): boolean => moment().diff(moment(birthDate), 'months') >= 12;

/** Readable form of a stored option value: the server keeps them UPPER_SNAKE (HALL_VALGEGA -> HALL VALGEGA). */
export const formatOptionValue = (value: string | null | undefined): string => (value ?? '').replace(/_/g, ' ');
