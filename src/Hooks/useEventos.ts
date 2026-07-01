import { eventosService } from '@/Services/eventos.service';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import { toast } from 'sonner';

export const useEventos = () => {
  const queryClient = useQueryClient();

  // Obtener lista de eventos
  const { data: eventos, isLoading, error } = useQuery({
    queryKey: ['eventos'],
    queryFn: () => eventosService.getAll().then(res => res.data),
  });

  // Crear evento
  const createMutation = useMutation({
    mutationFn: eventosService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['eventos'] });
      toast.success('Evento creado correctamente');
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Error al crear evento');
    },
  });

  // Actualizar evento
  const updateMutation = useMutation({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    mutationFn: ({ id, data }: { id: number; data: any }) =>
      eventosService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['eventos'] });
      toast.success('Evento actualizado correctamente');
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Error al actualizar evento');
    },
  });

  // Cancelar evento (eliminar)
  const deleteMutation = useMutation({
    mutationFn: eventosService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['eventos'] });
      toast.success('Evento cancelado');
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Error al cancelar evento');
    },
  });

  return {
    eventos: eventos || [],
    isLoading,
    error,
    createEvento: createMutation.mutateAsync,
    updateEvento: updateMutation.mutateAsync,
    deleteEvento: deleteMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
};