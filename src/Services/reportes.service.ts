import api from './api';

export const reportesService = {
  getResumenByEvento: (eventoId: number) => api.get(`/api/reportes/resumen?evento=${eventoId}`),
};