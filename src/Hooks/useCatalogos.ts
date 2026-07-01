import { areasService } from '@/Services/areas.service'
import { clientesService } from '@/Services/clientes.service'
import { eventosService } from '@/Services/eventos.service'
import { useQueries } from '@tanstack/react-query'


export const useCatalogos = () => {
  const results = useQueries({
    queries: [
      { queryKey: ['clientes'], queryFn: () => clientesService.getAll().then(res => res.data) },
      { queryKey: ['eventos'], queryFn: () => eventosService.getAll().then(res => res.data) },
      { queryKey: ['areas'], queryFn: () => areasService.getAll().then(res => res.data) },
    ],
  })

  const [clientesQuery, eventosQuery, areasQuery] = results

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const clientes = clientesQuery.data?.map((c: any) => ({
    value: c.idCliente,
    label: `${c.nombre} ${c.apellido} (${c.dni})`
  })) || []

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const eventos = eventosQuery.data?.map((e: any) => ({
    value: e.idEvento,
    label: `${e.nombre} - ${e.fecha}`
  })) || []

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const areas = areasQuery.data?.map((a: any) => ({
    value: a.idArea,
    label: `${a.nombre} (${a.tipo?.nombre || 'Sin tipo'})`
  })) || []

  return {
    clientes,
    eventos,
    areas,
    isLoading: clientesQuery.isLoading || eventosQuery.isLoading || areasQuery.isLoading,
    error: clientesQuery.error || eventosQuery.error || areasQuery.error,
  }
}