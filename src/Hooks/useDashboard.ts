import { useQueries, useQuery } from '@tanstack/react-query'

import { useMemo } from 'react'
import { format } from 'date-fns'
import { eventosService } from '@/Services/eventos.service'
import { reservasService } from '@/Services/reservas.service'
import { pagosService } from '@/Services/pagos.service'
import { reportesService } from '@/Services/reportes.service'

export const useDashboard = () => {
  // 1. Obtener eventos y reservas en paralelo
  const results = useQueries({
    queries: [
      { queryKey: ['eventos'], queryFn: () => eventosService.getAll().then(res => res.data) },
      { queryKey: ['reservas'], queryFn: () => reservasService.getAll().then(res => res.data) },
    ],
  })

  const [eventosQuery, reservasQuery] = results
  const isLoading = eventosQuery.isLoading || reservasQuery.isLoading
  const error = eventosQuery.error || reservasQuery.error

  // 2. Encontrar el evento activo
  const eventoActivo = useMemo(() => {
    if (!eventosQuery.data) return null
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return eventosQuery.data.find((e: any) => e.estado === 'activo')
  }, [eventosQuery.data])

  // 3. Obtener recaudación del evento activo
  const { data: recaudacionData, isLoading: recaudacionLoading } = useQuery({
    queryKey: ['recaudacion', eventoActivo?.idEvento],
    queryFn: () => {
      if (!eventoActivo) return null
      return pagosService.getRecaudacionByEvento(eventoActivo.idEvento).then(res => res.data)
    },
    enabled: !!eventoActivo,
  })

  // 4. Obtener resumen por área del evento activo (para la gráfica)
  const { data: resumenData, isLoading: resumenLoading } = useQuery({
    queryKey: ['resumen', eventoActivo?.idEvento],
    queryFn: () => {
      if (!eventoActivo) return null
      return reportesService.getResumenByEvento(eventoActivo.idEvento).then(res => res.data)
    },
    enabled: !!eventoActivo,
  })

  // 5. Obtener últimas 5 reservas
  const { data: ultimasReservas, isLoading: reservasUltimasLoading } = useQuery({
    queryKey: ['ultimasReservas'],
    queryFn: async () => {
      const res = await reservasService.getAll()
      return res.data.slice(0, 5)
    },
  })

  // 6. Calcular reservas de hoy
  const reservasHoy = useMemo(() => {
    if (!reservasQuery.data) return 0
    const hoy = format(new Date(), 'yyyy-MM-dd')
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return reservasQuery.data.filter((r: any) => {
      if (!r.fechaReserva) return false
      return format(new Date(r.fechaReserva), 'yyyy-MM-dd') === hoy
    }).length
  }, [reservasQuery.data])

  // 7. Calcular ocupación total (simplificada: asumimos capacidad total fija)
  // Idealmente deberías tener un endpoint que dé la capacidad total.
  // Por ahora, lo dejamos como cálculo mock basado en reservas del evento activo.
  const ocupacionTotal = useMemo(() => {
    if (!reservasQuery.data || !eventoActivo) return 0
    const reservasEvento = reservasQuery.data.filter(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (r: any) => r.evento?.idEvento === eventoActivo.idEvento
    )
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const totalPersonas = reservasEvento.reduce((sum: number, r: any) => sum + r.cantidadPersonas, 0)
    // Capacidad total estimada (suma de capacidades de áreas reservables)
    const capacidadTotal = 400 // Ajusta según tu discoteca
    return Math.min(Math.round((totalPersonas / capacidadTotal) * 100), 100)
  }, [reservasQuery.data, eventoActivo])

  return {
    isLoading: isLoading || recaudacionLoading || resumenLoading || reservasUltimasLoading,
    error,
    eventoActivo,
    recaudacion: recaudacionData?.total_recaudado || 0,
    reservasHoy,
    ocupacionTotal,
    ultimasReservas: ultimasReservas || [],
    resumenPorArea: resumenData?.por_area || [],
  }
}