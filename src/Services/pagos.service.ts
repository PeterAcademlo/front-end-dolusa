import api from './api';

export const pagosService = {
  // Registrar un pago
  create: (data: { id_reserva: number; id_metodo: number; monto: number }) =>
    api.post('/api/pagos', data),

  // Obtener pago de una reserva
  getByReserva: (idReserva: number) => api.get(`/api/pagos/${idReserva}`),

  // Cambiar estado de un pago
  updateEstado: (id: number, data: { estado_pago: string }) =>
    api.put(`/api/pagos/${id}/estado`, data),

  // Recaudación por evento
  getRecaudacionByEvento: (eventoId: number) =>
    api.get(`/api/pagos/recaudacion?evento=${eventoId}`),
};