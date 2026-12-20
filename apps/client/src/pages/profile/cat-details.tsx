import { animalsApi } from '@api/animals.service.ts';
import { useAlert } from '@context/alert-context.tsx';
import { useTranslation } from '@hooks/use-translation.tsx';
import type { Profile } from '@interfaces/profile.ts';
import React, { useState } from 'react';

import CatBlogPost from './cat-blog-post.tsx';
import CatDetailsHeader from './cat-details-header.tsx';
import CatFosterMainInfo from './cat-foster-main-info.tsx';
import CatImages from './cat-images.tsx';
import type { PersonalityValues } from './cat-personality-info.tsx';
import CatPersonalityInfo from './cat-personality-info.tsx';
import SaveBar from './save-bar.tsx';

type MainInfo = Profile['mainInfo'];

/** The cat profile a foster sees and edits (the admin page is AdminCatDetails). */
const CatDetails: React.FC<{
    selectedCat: Profile;
    setSelectedCat: React.Dispatch<React.SetStateAction<Profile | null>>;
    hasUnsavedChanges: boolean;
    onSaved: (cat: Profile) => void;
}> = ({ selectedCat, setSelectedCat, hasUnsavedChanges, onSaved }) => {
    const { t } = useTranslation();
    const { showAlert } = useAlert();
    const [isSaving, setIsSaving] = useState(false);
    const { mainInfo, personalityInfo } = selectedCat;

    const setMainInfo = <K extends keyof MainInfo>(key: K, value: MainInfo[K]) => {
        setSelectedCat({ ...selectedCat, mainInfo: { ...mainInfo, [key]: value } });
    };

    // The personality section also edits two fields that the API keeps in mainInfo.
    const personality: PersonalityValues = {
        ...personalityInfo,
        description: mainInfo.description,
        specialRequirementsForNewFamily: mainInfo.specialRequirementsForNewFamily,
    };
    const setPersonality = <K extends keyof PersonalityValues>(key: K, value: PersonalityValues[K]) => {
        if (key === 'description' || key === 'specialRequirementsForNewFamily') {
            setSelectedCat({ ...selectedCat, mainInfo: { ...mainInfo, [key]: value } });
        } else {
            setSelectedCat({ ...selectedCat, personalityInfo: { ...personalityInfo, [key]: value } });
        }
    };

    const handleSave = async () => {
        if (!hasUnsavedChanges || isSaving) {
            return;
        }
        setIsSaving(true);
        try {
            // Use the server's copy so newly uploaded images get their real ids.
            onSaved(await animalsApi.updateProfile(selectedCat));
            showAlert('Success', t('catDetails.saved'));
        } catch {
            showAlert('Error', t('saveError'));
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="space-y-6">
            <CatDetailsHeader cat={{ ...mainInfo, images: selectedCat.images }} />
            <CatBlogPost
                listingTitle={selectedCat.listingTitle}
                listingDescription={selectedCat.listingDescription}
                setValue={(key, value) => setSelectedCat({ ...selectedCat, [key]: value })}
            />
            <CatFosterMainInfo mainInfo={mainInfo} setValue={setMainInfo} />
            <CatPersonalityInfo personality={personality} setValue={setPersonality} />
            <CatImages
                animalId={selectedCat.animalId}
                catName={mainInfo.name}
                images={selectedCat.images}
                setImages={(images) => setSelectedCat({ ...selectedCat, images })}
            />
            <SaveBar disabled={!hasUnsavedChanges || isSaving} onSave={handleSave} />
        </div>
    );
};

export default CatDetails;
