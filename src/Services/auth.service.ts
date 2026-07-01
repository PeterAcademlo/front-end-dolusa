import api from './api';
import type { LoginCredentials } from '@/types/auth.types';

export const authService = {
  login: (credentials: LoginCredentials) =>
    api.post<{ token: string }>('/auth/login', credentials),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/auth/me'),
};