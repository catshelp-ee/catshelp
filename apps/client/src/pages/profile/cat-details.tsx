import { animalsApi } from '@api/animals.service.ts';
import { Button } from '@components/ui/button.tsx';
import { useAlert } from '@context/alert-context.tsx';
import { useTranslation } from '@hooks/use-translation.tsx';
import type { AdminProfile } from '@interfaces/admin-profile.ts';
import { Profile } from '@interfaces/profile.ts';
import { toAdminProfile } from '@utils/profile-utils.ts';
import { Save } from 'lucide-react';
import React, { useState } from 'react';


const CatDetails: React.FC<{
    selectedAnimal: Profile;
    hasUnsavedChanges: boolean;
    handleAnimalSave: (cat: Profile) => void;
}> = ({ selectedAnimal, hasUnsavedChanges, handleAnimalSave }) => {
    const { t } = useTranslation();
    const { showAlert } = useAlert();
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = async () => {
        if (!hasUnsavedChanges || isSaving) {
            return;
        }
        setIsSaving(true);
        try {
            const animal = await animalsApi.updateAnimal(selectedAnimal);
            handleAnimalSave(animal);
            showAlert('Success', t('catDetails.saved'));
        } catch {
            showAlert('Error', t('saveError'));
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <>
            {Object.keys(selectedAnimal || {}).length > 0 && (
                <div className="space-y-6">
                    <div className="sticky bottom-20 lg:bottom-6 z-10">
                        <div className="bg-white rounded-xl border border-gray-200 shadow-lg p-4">
                            <Button onClick={handleSave} disabled={!hasUnsavedChanges || isSaving} className="w-full bg-emerald-600 hover:bg-emerald-700" size="lg">
                                <Save className="w-4 h-4 mr-2" />
                                {t('saveAndUpdate')}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default CatDetails;
