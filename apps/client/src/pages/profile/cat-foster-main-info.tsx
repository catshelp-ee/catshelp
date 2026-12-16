import { Input } from '@components/ui/input.tsx';
import { Label } from '@components/ui/label.tsx';
import { Textarea } from '@components/ui/textarea.tsx';
import { useTranslation } from '@hooks/use-translation.tsx';
import type { AdminProfile } from '@interfaces/admin-profile.ts';
import { formatDate } from '@utils/date-utils.ts';
import { formatOptionValue } from '@utils/profile-utils.ts';
import React from 'react';

/** The foster's "Põhiandmed" card: base facts are read-only, only care notes are editable. */
const CatFosterMainInfo: React.FC<{
    selectedCat: AdminProfile;
    setSelectedCat: React.Dispatch<React.SetStateAction<AdminProfile | null>>;
}> = ({ selectedCat, setSelectedCat }) => {
    const { t } = useTranslation();
    // Translated label of a stored option value, or the value itself made readable.
    const optionLabel = (prefix: string, value: string) => (value ? t(`${prefix}.${value}`) || formatOptionValue(value) : '');
    const setValue = <K extends keyof AdminProfile>(key: K, value: AdminProfile[K]) => {
        setSelectedCat({ ...selectedCat, [key]: value });
    };

    return (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('catDetails.baseInfo')}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                    <p className="text-gray-600 mb-1">{t('catDetails.birthDate')}</p>
                    <p className="text-gray-900">{formatDate(selectedCat.birthDate, 'YYYY-MM-DD')}</p>
                </div>
                <div>
                    <p className="text-gray-600 mb-1">{t('catDetails.rescueDate')}</p>
                    <p className="text-gray-900">{formatDate(selectedCat.rescueDate, 'YYYY-MM-DD')}</p>
                </div>
                <div>
                    <p className="text-gray-600 mb-1">{t('catDetails.gender')}</p>
                    <p className="text-gray-900">{optionLabel('catDetails.genderOptions', selectedCat.gender)}</p>
                </div>
                <div>
                    <p className="text-gray-600 mb-1">{t('catDetails.color')}</p>
                    <p className="text-gray-900">{formatOptionValue(selectedCat.coatColor)}</p>
                </div>
                <div>
                    <p className="text-gray-600 mb-1">{t('catDetails.furLength')}</p>
                    <p className="text-gray-900">{optionLabel('catDetails.furLengthOptions', selectedCat.coatLength)}</p>
                </div>
                <div>
                    <p className="text-gray-600 mb-1">{t('catDetails.location')}</p>
                    <p className="text-gray-900">{selectedCat.location}</p>
                </div>
                <div>
                    <p className="text-gray-600 mb-1">{t('catDetails.chipNumber')}</p>
                    <p className="text-gray-900">{selectedCat.microchip}</p>
                </div>
            </div>

            <div className="mt-6 space-y-4">
                <div>
                    <Label htmlFor="timeInCare">{t('catDetails.timeInCare')}</Label>
                    <Input
                        id="timeInCare"
                        value={selectedCat.fosterStayDuration || ''}
                        onChange={(e) => setValue('fosterStayDuration', e.target.value)}
                        placeholder={t('catDetails.timeInCarePlaceholder')}
                    />
                </div>

                <div>
                    <Label htmlFor="chronicIllness">{t('catDetails.chronicIllness')}</Label>
                    <Input
                        id="chronicIllness"
                        value={selectedCat.chronicConditions || ''}
                        onChange={(e) => setValue('chronicConditions', e.target.value)}
                        placeholder={t('catDetails.chronicIllnessPlaceholder')}
                    />
                </div>

                <div>
                    <Label htmlFor="notes">{t('catDetails.notes')}</Label>
                    <Textarea
                        id="notes"
                        value={selectedCat.additionalNotes || ''}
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
                        value={selectedCat.rescueStory || ''}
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
