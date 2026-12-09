import { Input } from '@components/ui/input.tsx';
import { Textarea } from '@components/ui/textarea.tsx';
import { useTranslation } from '@hooks/use-translation.tsx';
import React from 'react';

import type { CatSectionProps } from './form-fields.tsx';
import { DateInput, Field } from './form-fields.tsx';

/** "Kuupäevad ja asukoht": rescue, cat room, adoption and listing dates, and where the cat was found. */
const CatDatesInfo: React.FC<CatSectionProps> = ({ selectedCat, setValue }) => {
    const { t } = useTranslation();

    return (
        <section>
            <h3 className="text-base font-semibold text-gray-900 mb-4">{t('catDetails.datesAndHistory')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                <Field label={t('catDetails.rescueDate')}>
                    <DateInput value={selectedCat.rescueDate} onChange={(value) => setValue('rescueDate', value)} />
                </Field>
                <Field label={t('catDetails.catRoomArrivalDate')}>
                    <DateInput value={selectedCat.catRoomArrivalDate} onChange={(value) => setValue('catRoomArrivalDate', value)} />
                </Field>
                <Field label={t('catDetails.adoptionDate')}>
                    <DateInput value={selectedCat.adoptionDate} onChange={(value) => setValue('adoptionDate', value)} />
                </Field>
                <Field label={t('catDetails.findLocation')}>
                    <Input
                        value={selectedCat.findLocation || ''}
                        onChange={(e) => setValue('findLocation', e.target.value)}
                        placeholder={t('catDetails.findLocationPlaceholder')}
                    />
                </Field>
                <Field label={t('catDetails.findLocationDetails')} className="sm:col-span-1 lg:col-span-2">
                    <Input
                        value={selectedCat.findLocationDetails || ''}
                        onChange={(e) => setValue('findLocationDetails', e.target.value)}
                        placeholder={t('catDetails.findLocationDetailsPlaceholder')}
                    />
                </Field>
                <Field label={t('catDetails.lastOnFacebook')}>
                    <DateInput value={selectedCat.lastOnFacebook} onChange={(value) => setValue('lastOnFacebook', value)} />
                </Field>
                <Field label={t('catDetails.lastOnWebsite')}>
                    <DateInput value={selectedCat.lastOnWebsite} onChange={(value) => setValue('lastOnWebsite', value)} />
                </Field>
                <Field label={t('catDetails.timeInCare')}>
                    <Input
                        value={selectedCat.fosterStayDuration || ''}
                        onChange={(e) => setValue('fosterStayDuration', e.target.value)}
                        placeholder={t('catDetails.timeInCarePlaceholder')}
                    />
                </Field>
                <Field label={t('catDetails.rescueStory')} className="sm:col-span-2 lg:col-span-3">
                    <Textarea
                        value={selectedCat.rescueStory || ''}
                        onChange={(e) => setValue('rescueStory', e.target.value)}
                        rows={3}
                        placeholder={t('catDetails.rescueStoryPlaceholder')}
                        className="resize-y"
                    />
                </Field>
            </div>
        </section>
    );
};

export default CatDatesInfo;
