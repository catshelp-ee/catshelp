import { animalsApi } from '@api/animals.service.ts';
import { Button } from '@components/ui/button.tsx';
import { useAlert } from '@context/alert-context.tsx';
import { useTranslation } from '@hooks/use-translation.tsx';
import type { AdminProfile } from '@interfaces/admin-profile.ts';
import { Save } from 'lucide-react';
import React, { useState } from 'react';

import CatBlogPost from './cat-blog-post.tsx';
import CatDetailsHeader from './cat-details-header.tsx';
import CatFosterMainInfo from './cat-foster-main-info.tsx';
import CatImages from './cat-images.tsx';
import CatMainInfo from './cat-main-info.tsx';
import CatPersonalityInfo from './cat-personality-info.tsx';

const CatDetails: React.FC<{
    selectedCat: AdminProfile;
    setSelectedCat: React.Dispatch<React.SetStateAction<AdminProfile | null>>;
    /** Admins edit every field; fosters get the limited view. */
    isAdmin: boolean;
    hasUnsavedChanges: boolean;
    onSaved: (cat: AdminProfile) => void;
}> = ({ selectedCat, setSelectedCat, isAdmin, hasUnsavedChanges, onSaved }) => {
    const { t } = useTranslation();
    const { showAlert } = useAlert();
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = async () => {
        if (!hasUnsavedChanges || isSaving) {
            return;
        }
        setIsSaving(true);
        try {
            // Use the server's copy so newly uploaded images get their real ids.
            onSaved(await animalsApi.updateAnimal(selectedCat));
            showAlert('Success', t('catDetails.saved'));
        } catch {
            showAlert('Error', t('saveError'));
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <>
            {Object.keys(selectedCat || {}).length > 0 && (
                <div className="space-y-6">
                    <CatDetailsHeader selectedCat={selectedCat} />

                    <CatBlogPost selectedCat={selectedCat} setSelectedCat={setSelectedCat} />
                    {isAdmin ? (
                        <CatMainInfo selectedCat={selectedCat} setSelectedCat={setSelectedCat} />
                    ) : (
                        <CatFosterMainInfo selectedCat={selectedCat} setSelectedCat={setSelectedCat} />
                    )}
                    <CatPersonalityInfo selectedCat={selectedCat} setSelectedCat={setSelectedCat} />
                    <CatImages selectedCat={selectedCat} setSelectedCat={setSelectedCat} />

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
