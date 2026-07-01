import api from './api';

export const reservasService = {
  getAll: () => api.get('/api/reservas'),

  getByEvento: (idEvento: number) => api.get(`/api/reservas/evento/${idEvento}`),

  getById: (id: number) => api.get(`/api/reservas/${id}`),

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  create: (data: any) => api.post('/api/reservas', data),

  updateEstado: (id: number, data: { id_estado: number }) =>
    api.put(`/api/reservas/${id}/estado`, data),
  
  delete: (id: number) => api.delete(`/api/reservas/${id}`),
};