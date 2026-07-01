// src/hooks/useAreas.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { areasService } from '@/Services/areas.service';
import { toast } from 'sonner';

export const useAreas = () => {
  const queryClient = useQueryClient();

  // Obtener todas las áreas
  const { data: areas, isLoading, error } = useQuery({
    queryKey: ['areas'],
    queryFn: () => areasService.getAll().then(res => res.data),
    staleTime: 60 * 1000, // 1 minuto
  });

  // Crear área
  const createMutation = useMutation({
    mutationFn: areasService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['areas'] });
      toast.success('Área creada correctamente');
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      const mensaje = error.response?.data?.error || 'Error al crear área';
      toast.error(mensaje);
    },
  });

  // Actualizar área
  const updateMutation = useMutation({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    mutationFn: ({ id, data }: { id: number; data: any }) =>
      areasService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['areas'] });
      toast.success('Área actualizada correctamente');
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      const mensaje = error.response?.data?.error || 'Error al actualizar área';
      toast.error(mensaje);
    },
  });

  // Desactivar área (DELETE)
  const deleteMutation = useMutation({
    mutationFn: areasService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['areas'] });
      toast.success('Área desactivada correctamente');
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      const mensaje = error.response?.data?.error || 'Error al desactivar área';
      toast.error(mensaje);
    },
  });

  return {
    areas: areas || [],
    isLoading,
    error,
    createArea: createMutation.mutateAsync,
    updateArea: updateMutation.mutateAsync,
    deleteArea: deleteMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
};