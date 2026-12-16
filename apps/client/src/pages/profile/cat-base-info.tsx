import { Input } from '@components/ui/input.tsx';
import { Textarea } from '@components/ui/textarea.tsx';
import { useTranslation } from '@hooks/use-translation.tsx';
import { formatOptionValue, getCategoryKey } from '@utils/profile-utils.ts';
import React from 'react';

import { careStatusOptions } from './care-status.ts';
import type { CatSectionProps } from './form-fields.tsx';
import { BooleanSelect, DateInput, Field, OptionSelect } from './form-fields.tsx';

// Option values as stored in the DB (UPPER_SNAKE_CASE, see Animal::normalizeOption).
const genderOptions = ['ISANE', 'EMANE'];
const furLengthOptions = ['LÜHIKARVALINE', 'POOLPIKK_KARV', 'PIKAKARVALINE'];
const locationTypeOptions = ['HOIUKODU', 'KASSITUBA', 'ÕUES'];

/** "Põhiandmed": identification, location, foster home and basic info. */
const CatBaseInfo: React.FC<CatSectionProps> = ({ selectedCat, setValue }) => {
    const { t } = useTranslation();
    const categoryKey = getCategoryKey(selectedCat.birthDate);

    return (
        <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('catDetails.baseInfo')}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                {/* Row 1: Identification */}
                <Field label={t('catDetails.name')}>
                    <Input value={selectedCat.name || ''} onChange={(e) => setValue('name', e.target.value)} />
                </Field>
                {/* Read-only: the Google Sheets sync matches rescues by this number */}
                <Field label={t('catDetails.rankNr')}>
                    <Input value={selectedCat.rankNr || ''} disabled className="bg-gray-50" />
                </Field>
                <Field label={t('catDetails.category')}>
                    <Input value={categoryKey ? t(categoryKey) : ''} disabled className="bg-gray-50" />
                </Field>

                {/* Row 2: Location & foster */}
                <Field label={t('catDetails.locationType')}>
                    <OptionSelect
                        value={selectedCat.locationType}
                        options={locationTypeOptions}
                        labelPrefix="catDetails.locationTypeOptions"
                        onChange={(value) => setValue('locationType', value)}
                    />
                </Field>
                <Field label={t('catDetails.town')}>
                    <Input value={selectedCat.town || ''} onChange={(e) => setValue('town', e.target.value)} placeholder={t('catDetails.townPlaceholder')} />
                </Field>
                {/* Read-only: foster home assignment is managed outside the profile */}
                <Field label={t('catDetails.fosterHomeName')}>
                    <Input value={selectedCat.fosterHomeName || ''} disabled className="bg-gray-50" />
                </Field>
                <Field label={t('catDetails.careStatus')}>
                    <OptionSelect
                        value={selectedCat.status}
                        options={careStatusOptions}
                        labelPrefix="catDetails.careStatusOptions"
                        allowEmpty
                        onChange={(value) => setValue('status', value)}
                    />
                </Field>

                {/* Row 3: Basic info */}
                <Field label={t('catDetails.birthDate')}>
                    <DateInput value={selectedCat.birthDate} onChange={(value) => setValue('birthDate', value)} />
                </Field>
                <Field label={t('catDetails.gender')}>
                    <OptionSelect
                        value={selectedCat.gender}
                        options={genderOptions}
                        labelPrefix="catDetails.genderOptions"
                        onChange={(value) => setValue('gender', value)}
                    />
                </Field>
                <Field label={t('catDetails.color')}>
                    <Input value={formatOptionValue(selectedCat.coatColor)} onChange={(e) => setValue('coatColor', e.target.value)} />
                </Field>

                {/* Row 4: Fur, chip */}
                <Field label={t('catDetails.furLength')}>
                    <OptionSelect
                        value={selectedCat.coatLength}
                        options={furLengthOptions}
                        labelPrefix="catDetails.furLengthOptions"
                        onChange={(value) => setValue('coatLength', value)}
                    />
                </Field>
                <Field label={t('catDetails.chipNumber')}>
                    <Input
                        value={selectedCat.microchip || ''}
                        onChange={(e) => setValue('microchip', e.target.value)}
                        placeholder={t('catDetails.chipNumber')}
                    />
                </Field>
                <Field label={t('catDetails.chipRegisteredWithUs')}>
                    <BooleanSelect value={selectedCat.chipRegisteredWithUs} onChange={(value) => setValue('chipRegisteredWithUs', value)} />
                </Field>

                {/* Row 5: Image link + notes */}
                <Field label={t('catDetails.imageLink')} className="sm:col-span-2 lg:col-span-3">
                    <Input value={selectedCat.imageLink || ''} onChange={(e) => setValue('imageLink', e.target.value)} placeholder="https://..." />
                </Field>
                <Field label={t('catDetails.notes')} className="sm:col-span-2 lg:col-span-3">
                    <Textarea
                        value={selectedCat.additionalNotes || ''}
                        onChange={(e) => setValue('additionalNotes', e.target.value)}
                        rows={2}
                        placeholder={t('catDetails.notesPlaceholder')}
                        className="resize-y"
                    />
                </Field>
            </div>
        </section>
    );
};

export default CatBaseInfo;
