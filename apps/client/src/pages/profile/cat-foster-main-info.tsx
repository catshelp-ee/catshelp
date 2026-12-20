import { Input } from '@components/ui/input.tsx';
import { Label } from '@components/ui/label.tsx';
import { Textarea } from '@components/ui/textarea.tsx';
import { useTranslation } from '@hooks/use-translation.tsx';
import type { Profile } from '@interfaces/profile.ts';
import { formatDate } from '@utils/date-utils.ts';
import { formatOptionValue } from '@utils/profile-utils.ts';
import React from 'react';

/** The foster's "Põhiandmed" card: base facts are read-only, only care notes are editable. */
type MainInfo = Profile['mainInfo'];

const CatFosterMainInfo: React.FC<{
    mainInfo: MainInfo;
    setValue: <K extends keyof MainInfo>(key: K, value: MainInfo[K]) => void;
}> = ({ mainInfo, setValue }) => {
    const { t } = useTranslation();
    // Translated label of a stored option value, or the value itself made readable.
    const optionLabel = (prefix: string, value: string) => (value ? t(`${prefix}.${value}`) || formatOptionValue(value) : '');

    return (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('catDetails.baseInfo')}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                    <p className="text-gray-600 mb-1">{t('catDetails.birthDate')}</p>
                    <p className="text-gray-900">{formatDate(mainInfo.birthDate, 'YYYY-MM-DD')}</p>
                </div>
                <div>
                    <p className="text-gray-600 mb-1">{t('catDetails.rescueDate')}</p>
                    <p className="text-gray-900">{formatDate(mainInfo.rescueDate, 'YYYY-MM-DD')}</p>
                </div>
                <div>
                    <p className="text-gray-600 mb-1">{t('catDetails.gender')}</p>
                    <p className="text-gray-900">{optionLabel('catDetails.genderOptions', mainInfo.gender)}</p>
                </div>
                <div>
                    <p className="text-gray-600 mb-1">{t('catDetails.color')}</p>
                    <p className="text-gray-900">{formatOptionValue(mainInfo.coatColor)}</p>
                </div>
                <div>
                    <p className="text-gray-600 mb-1">{t('catDetails.furLength')}</p>
                    <p className="text-gray-900">{optionLabel('catDetails.furLengthOptions', mainInfo.coatLength)}</p>
                </div>
                <div>
                    <p className="text-gray-600 mb-1">{t('catDetails.location')}</p>
                    <p className="text-gray-900">{mainInfo.location}</p>
                </div>
                <div>
                    <p className="text-gray-600 mb-1">{t('catDetails.chipNumber')}</p>
                    <p className="text-gray-900">{mainInfo.microchip}</p>
                </div>
            </div>

            <div className="mt-6 space-y-4">
                <div>
                    <Label htmlFor="timeInCare">{t('catDetails.timeInCare')}</Label>
                    <Input
                        id="timeInCare"
                        value={mainInfo.fosterStayDuration || ''}
                        onChange={(e) => setValue('fosterStayDuration', e.target.value)}
                        placeholder={t('catDetails.timeInCarePlaceholder')}
                    />
                </div>

                <div>
                    <Label htmlFor="chronicIllness">{t('catDetails.chronicIllness')}</Label>
                    <Input
                        id="chronicIllness"
                        value={mainInfo.chronicConditions || ''}
                        onChange={(e) => setValue('chronicConditions', e.target.value)}
                        placeholder={t('catDetails.chronicIllnessPlaceholder')}
                    />
                </div>

                <div>
                    <Label htmlFor="notes">{t('catDetails.notes')}</Label>
                    <Textarea
                        id="notes"
                        value={mainInfo.additionalNotes || ''}
                        onChange={(e) => setValue('additionalNotes', e.target.value)}
                        rows={2}
                        placeholder={t('catDetails.notesPlaceholder')}
                        className="resize-y"
                    />
                </div>

                <div>
                    <Label htmlFor="rescueStory">{t('catDetails.rescueStory')}</Label>
                    <Textarea
                        id="rescueStory"
                        value={mainInfo.rescueStory || ''}
                        onChange={(e) => setValue('rescueStory', e.target.value)}
                        rows={3}
                        placeholder={t('catDetails.rescueStoryPlaceholder')}
                        className="resize-y"
                    />
                </div>
            </div>
        </div>
    );
};

export default CatFosterMainInfo;
