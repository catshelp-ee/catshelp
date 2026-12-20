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

    /** The profile as a foster sees it (the user cat profile page). */
    getProfile: (animalId: number): Promise<Profile> => axios.get<Profile>(`/api/animals/${animalId}/profile`).then((r) => r.data),
    /** Saves a foster's edits and returns the server's copy. */
    updateProfile: (profile: Profile): Promise<Profile> => axios.put<Profile>('/api/animals', profile).then((r) => r.data),
    /** The flat profile the admin page edits. */
    getAnimal: (animalId: number): Promise<AdminProfile> => axios.get<Profile>(`/api/animals/${animalId}/profile`).then((r) => toAdminProfile(r.data)),
    getAnimals: (): Promise<AnimalSummary[]> => axios.get<AnimalSummary[]>(`/api/animals`).then((r) => r.data),

    /** Creates a new animal and resolves to its id. */
    createAnimal: (payload: CreateAnimalPayload): Promise<number> => axios.post<number>('/api/animals', payload, { withCredentials: true }).then((r) => r.data),
    /** Saves the profile and returns the server's copy (new images get their real ids). */
    updateAnimal: (cat: AdminProfile): Promise<AdminProfile> => axios.put<Profile>('/api/animals', toProfileDto(cat)).then((r) => toAdminProfile(r.data)),
};
