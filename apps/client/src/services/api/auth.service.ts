import type { CredentialResponse } from '@react-oauth/google';
import axios from 'axios';

export const authApi = {
    loginGoogle: (credential: CredentialResponse): Promise<void> => axios.post('/api/auth/login-google', credential).then(() => undefined),

    loginEmail: (email: string): Promise<void> => axios.post('/api/auth/login-email', { email }).then(() => undefined),

    logout: (): Promise<void> => axios.post('/api/auth/logout').then(() => undefined),
};
