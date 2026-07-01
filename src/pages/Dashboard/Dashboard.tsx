
import { Card, Spinner } from "@/components/common";
import { useDashboard } from "@/Hooks/useDashboard";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export const Dashboard = () => {
  const {
    isLoading,
    error,
    eventoActivo,
    recaudacion,
    reservasHoy,
    ocupacionTotal,
    ultimasReservas,
  } = useDashboard();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const message = (error as any)?.message;

  if (error) {
    return (
      <div className="text-error">Error al cargar el dashboard: {message}</div>
    );
  }

  // Datos para la gráfica (podemos obtenerlos de reportes más adelante)
  const data = [
    { area: "VIP", recaudado: 1200 },
    { area: "Barra", recaudado: 800 },
    { area: "Pista", recaudado: 600 },
    { area: "Terraza", recaudado: 400 },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Resumen del día</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card>
          <p className="text-sm opacity-50">Reservas hoy</p>
          <p className="text-2xl font-bold">{reservasHoy}</p>
        </Card>
        <Card>
          <p className="text-sm opacity-50">Recaudado</p>
          <p className="text-2xl font-bold">S/ {recaudacion.toFixed(2)}</p>
        </Card>
        <Card>
          <p className="text-sm opacity-50">Evento activo</p>
          <p className="text-2xl font-bold">
            {eventoActivo?.nombre || "Ninguno"}
          </p>
        </Card>
        <Card>
          <p className="text-sm opacity-50">Ocupación total</p>
          <p className="text-2xl font-bold">{ocupacionTotal}%</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Recaudación por área">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data}>
              <XAxis dataKey="area" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="recaudado" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Últimas reservas">
          <div className="overflow-x-auto">
            <table className="table table-sm">
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Área</th>
                  <th>Personas</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {ultimasReservas.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center opacity-50">
                      No hay reservas recientes
                    </td>
                  </tr>
                ) : (
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  ultimasReservas.map((r: any) => (
                    <tr key={r.idReserva}>
                      <td>
                        {r.cliente?.nombre} {r.cliente?.apellido}
                      </td>
                      <td>{r.area?.nombre}</td>
                      <td>{r.cantidadPersonas}</td>
                      <td>
                        <span
                          className={`badge ${
                            r.estadoReserva?.nombre === "confirmada"
                              ? "badge-success"
                              : r.estadoReserva?.nombre === "pendiente"
                                ? "badge-warning"
                                : r.estadoReserva?.nombre === "asistio"
                                  ? "badge-info"
                                  : "badge-ghost"
                          }`}
                        >
                          {r.estadoReserva?.nombre}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};;
