import type { AdminProfile } from '@interfaces/admin-profile.ts';
import CatDetails from '@pages/profile/cat-details.tsx';
import React, { useState } from 'react';


const AdminCatDetails: React.FC<{
    selectedCat: AdminProfile,
    setSelectedCat: React.Dispatch<React.SetStateAction<AdminProfile | null>>
}> = ({ selectedCat, setSelectedCat }) => {
    // Starts false: the parent remounts this per cat (key), so a newly opened cat has nothing unsaved.
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

    // Every edit goes through here, so an edit marks the cat as having unsaved changes.
    const handleCatChange: React.Dispatch<React.SetStateAction<AdminProfile | null>> = (cat) => {
        setSelectedCat(cat);
        setHasUnsavedChanges(true);
    };

    const handleSaved = (cat: AdminProfile) => {
        setSelectedCat(cat);
        setHasUnsavedChanges(false);
    };

    return (
        <>
            {selectedCat && (
                <CatDetails
                    selectedCat={selectedCat}
                    setSelectedCat={handleCatChange}
                    isAdmin
                    hasUnsavedChanges={hasUnsavedChanges}
                    onSaved={handleSaved}
                />
            )}
        </>
    );
};

export default AdminCatDetails;
