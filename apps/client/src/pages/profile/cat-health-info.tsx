import { Input } from '@components/ui/input.tsx';
import { Textarea } from '@components/ui/textarea.tsx';
import { useTranslation } from '@hooks/use-translation.tsx';
import moment from 'moment';
import React from 'react';

import type { CatSectionProps } from './form-fields.tsx';
import { DateInput, Field, OptionSelect } from './form-fields.tsx';

// Product names are stored as written.
const complexVaccineOptions = ['Feligen CRP', 'Versifel CVR', 'Nobivac Tricat Trio'];
const rabiesVaccineOptions = ['Feligen R', 'Biocan R', 'Versiguard', 'Rabisin Multi', 'Rabisin R', 'Rabigen Mono', 'Purevax RCP'];
// Spayed / neutered as stored in the DB.
const yesNoOptions = ['JAH', 'EI'];

/** Vaccines are due this many years after the last one. Keep in sync with TreatmentService::INTERVALS. */
const VACCINE_INTERVAL_YEARS = 2;

/** Next vaccination date ('YYYY-MM-DD'), derived from the last one; not editable. */
const nextVaccinationDate = (date: string | null): string => {
    const last = moment(date, 'YYYY-MM-DD', true);
    return date && last.isValid() ? last.add(VACCINE_INTERVAL_YEARS, 'years').format('YYYY-MM-DD') : '';
};

/** "Terviseandmed": vaccinations, sterilisation, deworming and health notes. */
const CatHealthInfo: React.FC<CatSectionProps> = ({ selectedCat, setValue }) => {
    const { t } = useTranslation();

    return (
        <section>
            <h3 className="text-base font-semibold text-gray-900 mb-4">{t('catDetails.healthInfo')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                <Field label={t('catDetails.complexVaccine')}>
                    <OptionSelect
                        value={selectedCat.complexVaccineName}
                        options={complexVaccineOptions}
                        placeholder={t('catDetails.selectVaccine')}
                        allowEmpty
                        onChange={(value) => setValue('complexVaccineName', value)}
                    />
                </Field>
                <Field label={t('catDetails.complexVaccineDate')}>
                    <DateInput value={selectedCat.complexVaccineDate} onChange={(value) => setValue('complexVaccineDate', value)} />
                </Field>
                <Field label={t('catDetails.nextComplexVaccineDate')}>
                    <Input type="date" value={nextVaccinationDate(selectedCat.complexVaccineDate)} disabled className="bg-gray-50" />
                </Field>
                <Field label={t('catDetails.rabiesVaccine')}>
                    <OptionSelect
                        value={selectedCat.rabiesVaccineName}
                        options={rabiesVaccineOptions}
                        placeholder={t('catDetails.selectVaccine')}
                        allowEmpty
                        onChange={(value) => setValue('rabiesVaccineName', value)}
                    />
                </Field>
                <Field label={t('catDetails.rabiesVaccineDate')}>
                    <DateInput value={selectedCat.rabiesVaccineDate} onChange={(value) => setValue('rabiesVaccineDate', value)} />
                </Field>
                <Field label={t('catDetails.nextRabiesVaccineDate')}>
                    <Input type="date" value={nextVaccinationDate(selectedCat.rabiesVaccineDate)} disabled className="bg-gray-50" />
                </Field>
                <Field label={t('catDetails.spayedOrNeutered')}>
                    <OptionSelect
                        value={selectedCat.spayedOrNeutered}
                        options={yesNoOptions}
                        labelPrefix="catDetails.yesNoOptions"
                        onChange={(value) => setValue('spayedOrNeutered', value)}
                    />
                </Field>
                <Field label={t('catDetails.lastDewormingDate')}>
                    <DateInput value={selectedCat.lastDewormingDate} onChange={(value) => setValue('lastDewormingDate', value)} />
                </Field>
                <Field label={t('catDetails.dewormingName')}>
                    <Input
                        value={selectedCat.dewormingName || ''}
                        onChange={(e) => setValue('dewormingName', e.target.value)}
                        placeholder={t('catDetails.dewormingNamePlaceholder')}
                    />
                </Field>
                <Field label={t('catDetails.chronicIllness')} className="sm:col-span-2 lg:col-span-3">
                    <Input
                        value={selectedCat.chronicConditions || ''}
                        onChange={(e) => setValue('chronicConditions', e.target.value)}
                        placeholder={t('catDetails.chronicIllnessPlaceholder')}
                    />
                </Field>
                <Field label={t('catDetails.otherNotes')} className="sm:col-span-2 lg:col-span-3">
                    <Textarea
                        value={selectedCat.otherNotes || ''}
                        onChange={(e) => setValue('otherNotes', e.target.value)}
                        rows={2}
                        placeholder={t('catDetails.otherNotesPlaceholder')}
                        className="resize-y"
                    />
                </Field>
            </div>
        </section>
    );
};

export default CatHealthInfo;
