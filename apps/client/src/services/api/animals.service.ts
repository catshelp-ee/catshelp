import type { AdminProfile } from '@interfaces/admin-profile.ts';
import type { AnimalReminder, AnimalReminders } from '@interfaces/animal-reminder.ts';
import type { AnimalSummary } from '@interfaces/animal-summary.ts';
import type { Profile } from '@interfaces/profile.ts';
import { toAdminProfile, toProfileDto } from '@utils/profile-utils.ts';
import axios from 'axios';

export type CreateAnimalPayload = {
    notes: string;
    location: string;
    state: string;
};

export const animalsApi = {
    getReminders: (animalId: number): Promise<AnimalReminders> => axios.get<AnimalReminders>(`/api/animals/${animalId}/reminders`).then((r) => r.data),
    completeReminder: (reminderId: number): Promise<AnimalReminder> =>
        axios
            .put(`/api/animals/reminders/${reminderId}`, {
                completed_date: new Date().toISOString(),
            })
            .then((r) => r.data),

    getAnimal: (animalId: number): Promise<Profile> => axios.get<Profile>(`/api/animals/${animalId}/profile`).then((r) => r.data),
    getAnimals: (): Promise<AnimalSummary[]> => axios.get<AnimalSummary[]>(`/api/animals`).then((r) => r.data),

    createAnimal: (payload: CreateAnimalPayload): Promise<number> => axios.post<number>('/api/animals', payload, { withCredentials: true }).then((r) => r.data),
    updateAnimal: (cat: Profile): Promise<Profile> => axios.put<Profile>('/api/animals', cat).then((r) => r.data),
    getAdminProfile: (animalId: number): Promise<AdminProfile> => animalsApi.getAnimal(animalId).then(toAdminProfile),
    updateAdminProfile: (cat: AdminProfile): Promise<AdminProfile> => animalsApi.updateAnimal(toProfileDto(cat)).then(toAdminProfile),
};
