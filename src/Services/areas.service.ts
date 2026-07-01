import api from './api'

export const areasService = {
  getAll: () => api.get('/api/areas'),

  getById: (id: number) => api.get(`/api/areas/${id}`),

  getDisponibilidad: (areaId: number, eventoId: number) =>
    api.get(`/api/areas/${areaId}/disponibilidad?evento=${eventoId}`),

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  create: (data: any) => api.post('/api/areas', data),

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  update: (id: number, data: any) => api.put(`/api/areas/${id}`, data),
  
  delete: (id: number) => api.delete(`/api/areas/${id}`),
}