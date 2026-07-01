import api from './api';

export const eventosService = {
  getAll: () => api.get('/api/eventos'),
  getById: (id: number) => api.get(`/api/eventos/${id}`),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  create: (data: any) => api.post('/api/eventos', data),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  update: (id: number, data: any) => api.put(`/api/eventos/${id}`, data),
  delete: (id: number) => api.delete(`/api/eventos/${id}`),
  getAreas: (id: number) => api.get(`/api/eventos/${id}/areas`),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  assignAreas: (id: number, data: any) => api.post(`/api/eventos/${id}/areas`, data),
};