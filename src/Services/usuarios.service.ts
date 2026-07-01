// src/services/usuarios.service.ts
import api from './api';

export const usuariosService = {
  getAll: () => api.get('/api/usuarios'),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  create: (data: any) => api.post('/api/usuarios', data),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  update: (id: number, data: any) => api.put(`/api/usuarios/${id}`, data),
  delete: (id: number) => api.delete(`/api/usuarios/${id}`),
};