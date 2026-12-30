import { animalsApi } from '@api/animals.service.ts';
import { Button } from '@components/ui/button.tsx';
import { useAlert } from '@context/alert-context.tsx';
import { useTranslation } from '@hooks/use-translation.tsx';
import type { Profile } from '@interfaces/profile.ts';
import CatBlogPost from '@pages/profile/cat-blog-post.tsx';
import CatDetailsHeader from '@pages/profile/cat-details-header.tsx';
import CatImages from '@pages/profile/cat-images.tsx';
import CatMainInfo from '@pages/profile/cat-main-info.tsx';
import CatPersonalityInfo from '@pages/profile/cat-personality-info.tsx';
import { Save } from 'lucide-react';
import React, { useState } from 'react';

const AdminCatDetails: React.FC<{
    selectedCat: Profile;
    setSelectedCat: React.Dispatch<React.SetStateAction<Profile | null>>;
}> = ({ selectedCat, setSelectedCat }) => {
    const { t } = useTranslation();
    const { showAlert } = useAlert();
    const [isSaving, setIsSaving] = useState(false);
    // Starts false: the parent remounts this per cat (key), so a newly opened cat has nothing unsaved.
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

    const handleCatChange: React.Dispatch<React.SetStateAction<Profile | null>> = (cat) => {
        setSelectedCat(cat);
        setHasUnsavedChanges(true);
    };

    const handleSave = async () => {
        if (!hasUnsavedChanges || isSaving) {
            return;
        }
        setIsSaving(true);
        try {
            setSelectedCat(await animalsApi.updateAnimal(selectedCat));
            setHasUnsavedChanges(false);
            showAlert('Success', t('catDetails.saved'));
        } catch {
            showAlert('Error', t('saveError'));
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="space-y-6">
            <CatDetailsHeader selectedCat={selectedCat} />
            <CatBlogPost selectedCat={selectedCat} setSelectedCat={handleCatChange} />
            <CatMainInfo selectedCat={selectedCat} setSelectedCat={handleCatChange} />
            <CatPersonalityInfo selectedCat={selectedCat} setSelectedCat={handleCatChange} />
            <CatImages selectedCat={selectedCat} setSelectedCat={handleCatChange} />
            <div className="sticky bottom-20 lg:bottom-6 z-10">
                <div className="bg-white rounded-xl border border-gray-200 shadow-lg p-4">
                    <Button onClick={handleSave} disabled={!hasUnsavedChanges || isSaving} className="w-full bg-emerald-600 hover:bg-emerald-700" size="lg">
                        <Save className="w-4 h-4 mr-2" />
                        {t('saveAndUpdate')}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default AdminCatDetails;
