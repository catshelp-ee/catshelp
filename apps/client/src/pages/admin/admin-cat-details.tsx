import AdminViewAnimalHealthData from '@components/admin-view-animal-health-data.tsx';
import AdminViewDates from '@components/admin-view-dates.tsx';
import AdminViewMainInfo from '@components/admin-view-main-info.tsx';
import AnimalDetailsHeader from '@components/animal-details-header.tsx';
import AnimalImages from '@components/animal-images.tsx';
import AnimalPersonalityInfo from '@components/animal-personality-info.tsx';
import { useAlert } from '@context/alert-context.tsx';
import { Animal } from '@interfaces/animal.ts';
import type { Profile } from '@interfaces/profile.ts';
import { Button } from '@mui/material';
import axios from 'axios';
import { Save } from 'lucide-react';
import React, { useContext } from 'react';
import { AnimalContext } from './admin-cat-profile.tsx';

export default function AdminCatDetails() {
    const animal = useContext(AnimalContext);

    if (!animal) {
        return;
    }

    const { showAlert } = useAlert();

    const handleSave = async () => {
        const mainInfo = { animal: {}, rescue: {} };
        window.dispatchEvent(new CustomEvent("animal:save:main", { detail: { mainInfo } }));

        try {
            await Promise.all([
                axios.put(`/api/animals/${mainInfo.animal.id}`, mainInfo.animal),
                //axios.put(`/api/rescues/${mainInfo.rescue.animalId}`, mainInfo.rescue),
            ]);

            showAlert('Success', 'Andmed uuendatud!');
        } catch {
            showAlert('Error', 'Andmete uuendamine ebaõnnestus');

        }
    }

    return (
        <>
            {animal && (
                <>
                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <AnimalDetailsHeader />
                    </div>

                    <div className="bg-white rounded-xl border border-gray-200 p-6">
                        <AdminViewMainInfo />
                    </div>

                    <div className="sticky bottom-4 z-10 bg-white rounded-xl border border-gray-200 shadow-lg p-4">
                        <Button
                            onClick={handleSave}
                            disabled={!animal}
                            variant="contained"
                            fullWidth
                            disableElevation
                            sx={{
                                backgroundColor: '#059669',
                                '&:hover': { backgroundColor: '#047857' },
                                '&.Mui-disabled': { backgroundColor: '#a7d7c5', color: '#fff' },
                                textTransform: 'none',
                                fontSize: '14px',
                                fontWeight: 600,
                                borderRadius: '8px',
                                py: 1.25,
                                gap: 1,
                            }}
                        >
                            <Save className="w-4 h-4" />
                            Salvesta ja uuenda veebis
                        </Button>
                    </div>
                </>
            )}
        </>
    );
};
