import { useAlert } from '@context/alert-context.tsx';
import { useIsMobile } from '@context/is-mobile-context.tsx';
import { observer } from 'mobx-react-lite';
import React, { useCallback, useEffect, useState } from 'react';

import CatDetails from './cat-details.tsx';
import ProfileTabs from './profile-tabs.tsx';
import AuthStore from '@stores/AuthStore.ts';
import { usersApi } from '@api/users.service.ts';
import { AnimalSummary } from '@interfaces/animal-summary.ts';
import { Profile } from '@interfaces/profile.ts';

const CatProfile: React.FC = () => {
    const { showAlert } = useAlert();
    const [cats, setCats] = useState<AnimalSummary[]>([]);
    const [selectedAnimal, setSelectedAnimal] = useState<Profile | null>(null);
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
    const isMobile = useIsMobile();

    // A loaded or just saved cat has nothing unsaved.
    const handleAnimalSave = useCallback((cat: Profile | null) => {
        setSelectedAnimal(cat);
        setHasUnsavedChanges(false);
    }, []);

    const handleAnimalChange: React.Dispatch<React.SetStateAction<Profile | null>> = useCallback((cat) => {
        setSelectedAnimal(cat);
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
                    <ProfileTabs cats={cats} handleAnimalSave={handleAnimalSave} hasUnsavedChanges={hasUnsavedChanges} />
                    {selectedAnimal && (
                        <CatDetails
                            selectedAnimal={selectedAnimal}
                            setSelectedAnimal={handleAnimalChange}
                            hasUnsavedChanges={hasUnsavedChanges}
                            handleAnimalSave={handleAnimalSave}
                        />
                    )}
                </>
            )}
        </div>
    );
};

export default observer(CatProfile);
