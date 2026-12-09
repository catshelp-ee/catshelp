import type { AnimalReminders } from '@interfaces/animal-reminder.ts';
import type { AnimalSummary } from '@interfaces/animal-summary.ts';
import type { UserResponse } from '@interfaces/user-response.ts';
import type { User } from '@interfaces/user.ts';
import axios from 'axios';

export const usersApi = {
    getMe: (): Promise<User> => axios.get<User>('/api/users/me').then((r) => r.data),

    getUser: (userId: number): Promise<UserResponse> => axios.get<UserResponse>(`/api/users/${userId}`).then((r) => r.data),

    getUserAnimals: (userId: number): Promise<AnimalSummary[]> => axios.get<AnimalSummary[]>(`/api/users/${userId}/animals`).then((r) => r.data),

    getUserReminders: (userId: number): Promise<AnimalReminders> => axios.get<AnimalReminders>(`/api/users/${userId}/reminders`).then((r) => r.data),
};
