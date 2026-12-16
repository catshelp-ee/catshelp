import { Input } from '@components/ui/input.tsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@components/ui/select.tsx';
import { useTranslation } from '@hooks/use-translation.tsx';
import type { AdminProfile } from '@interfaces/admin-profile.ts';
import { formatDate } from '@utils/date-utils.ts';
import { formatOptionValue } from '@utils/profile-utils.ts';
import React from 'react';

/** Radix Select can't use '' as an item value, so "no value" gets its own sentinel. */
const NONE = '__none__';

/** Props for a form section that edits fields of the cat. */
export interface CatSectionProps {
    selectedCat: AdminProfile;
    setValue: <K extends keyof AdminProfile>(key: K, value: AdminProfile[K]) => void;
}

export const Field: React.FC<{ label: string; className?: string; children: React.ReactNode }> = ({ label, className, children }) => (
    <div className={className}>
        <div className="text-gray-500 mb-1">{label}</div>
        {children}
    </div>
);

/**
 * Select over fixed values; keeps an unknown current value selectable instead of blanking it.
 * With allowEmpty, a "— None —" item clears the value.
 */
export const OptionSelect: React.FC<{
    value: string;
    options: string[];
    labelPrefix?: string;
    placeholder?: string;
    allowEmpty?: boolean;
    onChange: (value: string) => void;
}> = ({ value, options, labelPrefix, placeholder, allowEmpty, onChange }) => {
    const { t } = useTranslation();
    const allOptions = value && !options.includes(value) ? [...options, value] : options;
    const label = (option: string) => {
        if (!labelPrefix || !options.includes(option)) {
            return formatOptionValue(option);
        }
        return t(`${labelPrefix}.${option}`);
    };

    return (
        <Select value={value || ''} onValueChange={(val) => onChange(val === NONE ? '' : val)}>
            <SelectTrigger>
                <SelectValue placeholder={placeholder ?? t('selectOption')} />
            </SelectTrigger>
            <SelectContent>
                {allowEmpty && <SelectItem value={NONE}>{t('catDetails.none')}</SelectItem>}
                {allOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                        {label(option)}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
};

/** Yes / no select for a boolean that may still be unknown (null). */
export const BooleanSelect: React.FC<{
    value: boolean | null;
    onChange: (value: boolean) => void;
}> = ({ value, onChange }) => {
    const { t } = useTranslation();
    const selectValue = value === true ? 'yes' : value === false ? 'no' : '';

    return (
        <Select value={selectValue} onValueChange={(val) => onChange(val === 'yes')}>
            <SelectTrigger>
                <SelectValue placeholder={t('selectOption')} />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="yes">{t('catDetails.yes')}</SelectItem>
                <SelectItem value="no">{t('catDetails.no')}</SelectItem>
            </SelectContent>
        </Select>
    );
};

/** Date input that stores 'YYYY-MM-DD' (or null when cleared). */
export const DateInput: React.FC<{
    value: Date | string | null;
    onChange: (value: string | null) => void;
    disabled?: boolean;
}> = ({ value, onChange, disabled }) => (
    <Input
        type="date"
        value={formatDate(value, 'YYYY-MM-DD')}
        onChange={(e) => onChange(e.target.value || null)}
        disabled={disabled}
        className={disabled ? 'bg-gray-50' : undefined}
    />
);
