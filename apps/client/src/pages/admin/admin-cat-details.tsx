import { animalsApi } from '@api/animals.service.ts';
import { useAlert } from '@context/alert-context.tsx';
import { useTranslation } from '@hooks/use-translation.tsx';
import type { AdminProfile } from '@interfaces/admin-profile.ts';
import CatBlogPost from '@pages/profile/cat-blog-post.tsx';
import CatDetailsHeader from '@pages/profile/cat-details-header.tsx';
import CatImages from '@pages/profile/cat-images.tsx';
import CatMainInfo from '@pages/profile/cat-main-info.tsx';
import CatPersonalityInfo from '@pages/profile/cat-personality-info.tsx';
import SaveBar from '@pages/profile/save-bar.tsx';
import React, { useState } from 'react';

/** The admin's cat profile: every field is editable. */
const AdminCatDetails: React.FC<{
    selectedCat: AdminProfile;
    setSelectedCat: React.Dispatch<React.SetStateAction<AdminProfile | null>>;
}> = ({ selectedCat, setSelectedCat }) => {
    const { t } = useTranslation();
    const { showAlert } = useAlert();
    const [isSaving, setIsSaving] = useState(false);
    // Starts false: the parent remounts this per cat (key), so a newly opened cat has nothing unsaved.
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

    // Every edit goes through here, so an edit marks the cat as having unsaved changes.
    const handleCatChange: React.Dispatch<React.SetStateAction<AdminProfile | null>> = (cat) => {
        setSelectedCat(cat);
        setHasUnsavedChanges(true);
    };
    const setValue = <K extends keyof AdminProfile>(key: K, value: AdminProfile[K]) => {
        handleCatChange({ ...selectedCat, [key]: value });
    };

    const handleSave = async () => {
        if (!hasUnsavedChanges || isSaving) {
            return;
        }
        setIsSaving(true);
        try {
            // Use the server's copy so newly uploaded images get their real ids.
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
            <CatDetailsHeader cat={selectedCat} />
            <CatBlogPost listingTitle={selectedCat.listingTitle} listingDescription={selectedCat.listingDescription} setValue={setValue} />
            <CatMainInfo selectedCat={selectedCat} setSelectedCat={handleCatChange} />
            <CatPersonalityInfo personality={selectedCat} setValue={(key, value) => handleCatChange({ ...selectedCat, [key]: value })} />
            <CatImages animalId={selectedCat.animalId} catName={selectedCat.name} images={selectedCat.images} setImages={(images) => setValue('images', images)} />
            <SaveBar disabled={!hasUnsavedChanges || isSaving} onSave={handleSave} />
        </div>
    );
};

export default AdminCatDetails;
