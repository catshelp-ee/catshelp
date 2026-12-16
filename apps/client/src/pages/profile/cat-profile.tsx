import type { AdminProfile } from '@interfaces/admin-profile.ts';
import { useAlert } from '@context/alert-context.tsx';
import { useIsMobile } from '@context/is-mobile-context.tsx';
import { observer } from 'mobx-react-lite';
import React, { useCallback, useEffect, useMemo, useState } from 'react';

import CatDetails from './cat-details.tsx';
import { isProfileDirty } from '@utils/profile-utils.ts';
import ProfileTabs from './profile-tabs.tsx';
import AuthStore from '@stores/AuthStore.ts';
import { usersApi } from '@api/users.service.ts';
import { AnimalSummary } from '@interfaces/animal-summary.ts';

const CatProfile: React.FC = () => {
    const { showAlert } = useAlert();
    const [cats, setCats] = useState<AnimalSummary[]>([]);
    const [selectedCat, setSelectedCat] = useState<AdminProfile | null>(null);
    // Last saved/loaded state of the selected cat, used to detect unsaved edits.
    const [savedCat, setSavedCat] = useState<AdminProfile | null>(null);
    const isMobile = useIsMobile();
    const isDirty = useMemo(() => isProfileDirty(selectedCat, savedCat), [selectedCat, savedCat]);

    const handleCatLoaded = useCallback((cat: AdminProfile | null) => {
        setSelectedCat(cat);
        setSavedCat(cat);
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
                    <ProfileTabs cats={cats} onCatLoaded={handleCatLoaded} isDirty={isDirty} />
                    {selectedCat && (
                        <CatDetails
                            selectedCat={selectedCat}
                            setSelectedCat={setSelectedCat}
                            isAdmin={false}
                            isDirty={isDirty}
                            onSaved={handleCatLoaded}
                        />
                    )}
                </>
            )}
        </div>
    );
};

export default observer(CatProfile);
