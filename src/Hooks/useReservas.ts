import { reservasService } from '@/Services/reservas.service'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

import { toast } from 'sonner'

export const useReservas = () => {
  const queryClient = useQueryClient()

  // Obtener todas las reservas
  const { data: reservas, isLoading, error } = useQuery({
    queryKey: ['reservas'],
    queryFn: () => reservasService.getAll().then(res => res.data),
  })

  // Crear reserva
  const createMutation = useMutation({
    mutationFn: reservasService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reservas'] })
      toast.success('Reserva creada correctamente (estado: pendiente)')
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      const mensaje = error.response?.data?.error || 'Error al crear reserva'
      toast.error(mensaje)
    },
  })

  // Cambiar estado
  const updateEstadoMutation = useMutation({
    mutationFn: ({ id, id_estado }: { id: number; id_estado: number }) =>
      reservasService.updateEstado(id, { id_estado }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reservas'] })
      toast.success('Estado actualizado correctamente')
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      const mensaje = error.response?.data?.error || 'Error al actualizar estado'
      toast.error(mensaje)
    },
  })

  // Eliminar reserva (solo pendiente)
  const deleteMutation = useMutation({
    mutationFn: reservasService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reservas'] })
      toast.success('Reserva cancelada correctamente')
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      const mensaje = error.response?.data?.error || 'Error al cancelar reserva'
      toast.error(mensaje)
    },
  })

  return {
    reservas: reservas || [],
    isLoading,
    error,
    createReserva: createMutation.mutateAsync,
    updateEstado: updateEstadoMutation.mutateAsync,
    deleteReserva: deleteMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isUpdating: updateEstadoMutation.isPending,
    isDeleting: deleteMutation.isPending,
  }
}