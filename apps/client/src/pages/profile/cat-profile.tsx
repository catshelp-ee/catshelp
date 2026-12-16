import type { AdminProfile } from '@interfaces/admin-profile.ts';
import { useAlert } from '@context/alert-context.tsx';
import { useIsMobile } from '@context/is-mobile-context.tsx';
import { observer } from 'mobx-react-lite';
import React, { useCallback, useEffect, useState } from 'react';

import CatDetails from './cat-details.tsx';
import ProfileTabs from './profile-tabs.tsx';
import AuthStore from '@stores/AuthStore.ts';
import { usersApi } from '@api/users.service.ts';
import { AnimalSummary } from '@interfaces/animal-summary.ts';

const CatProfile: React.FC = () => {
    const { showAlert } = useAlert();
    const [cats, setCats] = useState<AnimalSummary[]>([]);
    const [selectedCat, setSelectedCat] = useState<AdminProfile | null>(null);
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
    const isMobile = useIsMobile();

    // A loaded or just saved cat has nothing unsaved.
    const handleCatLoaded = useCallback((cat: AdminProfile | null) => {
        setSelectedCat(cat);
        setHasUnsavedChanges(false);
    }, []);

    // Every edit goes through here, so an edit marks the cat as having unsaved changes.
    const handleCatChange: React.Dispatch<React.SetStateAction<AdminProfile | null>> = useCallback((cat) => {
        setSelectedCat(cat);
        setHasUnsavedChanges(true);
    }, []);
    const { user } = AuthStore;

    useEffect(() => {
        if (!user) {
            return;
        }

        const loadUserCats = async () => {
            try {
                const response = await usersApi.getUserAnimals(user.id);
                setCats(response);
            } catch (error) {
                console.error('Error loading cat profiles:', error);
                showAlert('Error', 'Kassi andmete pärimine ebaõnnestus');
                setCats([]);
            }
        };

        loadUserCats();
    }, [user, showAlert]);

    return (
        <div className="space-y-6">
            {cats.length !== 0 && (
                <>
                    <ProfileTabs cats={cats} onCatLoaded={handleCatLoaded} hasUnsavedChanges={hasUnsavedChanges} />
                    {selectedCat && (
                        <CatDetails
                            selectedCat={selectedCat}
                            setSelectedCat={handleCatChange}
                            isAdmin={false}
                            hasUnsavedChanges={hasUnsavedChanges}
                            onSaved={handleCatLoaded}
                        />
                    )}
                </>
            )}
        </div>
    );
};

export default observer(CatProfile);
