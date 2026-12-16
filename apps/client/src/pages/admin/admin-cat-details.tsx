import type { AdminProfile } from '@interfaces/admin-profile.ts';
import CatDetails from '@pages/profile/cat-details.tsx';
import { isProfileDirty } from '@utils/profile-utils.ts';
import React, { useState } from 'react';


const AdminCatDetails: React.FC<{
    selectedCat: AdminProfile,
    setSelectedCat: React.Dispatch<React.SetStateAction<AdminProfile | null>>
}> = ({ selectedCat, setSelectedCat }) => {
    // Last saved/loaded state of the cat, used to detect unsaved edits.
    const [savedCat, setSavedCat] = useState<AdminProfile | null>(selectedCat);

    // A different cat was opened: take it as the new saved state.
    if (selectedCat && selectedCat.animalId !== savedCat?.animalId) {
        setSavedCat(selectedCat);
    }

    const handleSaved = (cat: AdminProfile) => {
        setSelectedCat(cat);
        setSavedCat(cat);
    };

    return (
        <>
            {selectedCat && (
                <CatDetails
                    selectedCat={selectedCat}
                    setSelectedCat={setSelectedCat}
                    isAdmin
                    isDirty={isProfileDirty(selectedCat, savedCat)}
                    onSaved={handleSaved}
                />
            )}
        </>
    );
};

export default AdminCatDetails;
