import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { pagosService } from '@/Services/pagos.service';
import { toast } from 'sonner';

export const usePagos = () => {
  const queryClient = useQueryClient();

  // Obtener recaudación por evento (por defecto evento 1)
  const useRecaudacion = (eventoId: number) =>
    useQuery({
      queryKey: ['recaudacion', eventoId],
      queryFn: () => pagosService.getRecaudacionByEvento(eventoId).then(res => res.data),
      enabled: !!eventoId,
    });

  // Obtener pago de una reserva específica
  const usePagoByReserva = (idReserva: number) =>
    useQuery({
      queryKey: ['pago', idReserva],
      queryFn: () => pagosService.getByReserva(idReserva).then(res => res.data),
      enabled: !!idReserva,
    });

  // Crear pago (mutación)
  const createMutation = useMutation({
    mutationFn: pagosService.create,
    onSuccess: () => {
      // Invalidar caché de recaudación y pagos
      queryClient.invalidateQueries({ queryKey: ['recaudacion'] });
      queryClient.invalidateQueries({ queryKey: ['pagos'] });
      toast.success('Pago registrado correctamente');
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      const mensaje = error.response?.data?.error || 'Error al registrar pago';
      toast.error(mensaje);
    },
  });

  // Cambiar estado de pago (mutación)
  const updateEstadoMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: { estado_pago: string } }) =>
      pagosService.updateEstado(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recaudacion'] });
      queryClient.invalidateQueries({ queryKey: ['pagos'] });
      toast.success('Estado de pago actualizado');
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      const mensaje = error.response?.data?.error || 'Error al actualizar estado';
      toast.error(mensaje);
    },
  });

  return {
    useRecaudacion,
    usePagoByReserva,
    createPago: createMutation.mutateAsync,
    updateEstadoPago: updateEstadoMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isUpdating: updateEstadoMutation.isPending,
  };
};