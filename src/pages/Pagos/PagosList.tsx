import { useState } from "react";
import { useQueries, useQuery } from "@tanstack/react-query";
import { Card, Button, Modal, Spinner, Select } from "@/components/common";
import { usePagos } from "@/Hooks/usePagos";
import { PagoForm } from "@/components/Forms/PagoForm";
import { eventosService } from "@/Services/eventos.service";
import { reservasService } from "@/Services/reservas.service";
import { pagosService } from "@/Services/pagos.service";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { pdf } from "@react-pdf/renderer";
import { PagoReportPDF } from "@/components/reports/PagoReportPDF";
import { PagoDetalleReportPDF } from "@/components/reports/PagoDetalleReportPDF";
import { DetallePagoModal } from "@/components/modals/DetallePagoModal";

const METODOS_PAGO = [
  { value: "1", label: "Efectivo" },
  { value: "2", label: "Yape" },
  { value: "3", label: "Transferencia" },
  { value: "4", label: "Tarjeta" },
];

export const PagosList = () => {
  const [filtroEvento, setFiltroEvento] = useState<number | "todos">("todos");
  const [modalOpen, setModalOpen] = useState(false);
  const [detallePagoOpen, setDetallePagoOpen] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [reservaSeleccionada, setReservaSeleccionada] = useState<any>(null);
  const [generandoPDF, setGenerandoPDF] = useState(false);
  const [generandoDetallePDF, setGenerandoDetallePDF] = useState(false);

  const { useRecaudacion, usePagoByReserva, createPago, isCreating } =
    usePagos();

  const { data: eventos, isLoading: eventosLoading } = useQuery({
    queryKey: ["eventos"],
    queryFn: () => eventosService.getAll().then((res) => res.data),
  });

  const { data: reservas, isLoading: reservasLoading } = useQuery({
    queryKey: ["reservas", filtroEvento],
    queryFn: async () => {
      let reservasData;
      if (filtroEvento === "todos") {
        const res = await reservasService.getAll();
        reservasData = res.data;
      } else {
        const res = await reservasService.getByEvento(filtroEvento);
        reservasData = res.data;
      }
      return reservasData.filter(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (r: any) =>
          r.estado?.nombre === "confirmada" || r.estado?.nombre === "asistio",
      );
    },
  });

  const pagosQueries = useQueries({
    queries:
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      reservas?.map((r: any) => ({
        queryKey: ["pago", r.idReserva],
        queryFn: () =>
          pagosService.getByReserva(r.idReserva).then((res) => ({
            reserva: r,
            pago: res.data,
          })),
        enabled: !!reservas,
        staleTime: 60 * 1000, // 👈 Evita refetch innecesario
      })) || [],
  });

  const pagosConReserva = pagosQueries
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .map((q) => q.data as { reserva: any; pago: any } | undefined)
    .filter(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (data): data is { reserva: any; pago: any } =>
        data !== undefined && data.pago !== undefined,
    );

  const isLoadingPagos = pagosQueries.some((q) => q.isLoading);
  const isLoading = eventosLoading || reservasLoading || isLoadingPagos;

  const { data: recaudacion } = useRecaudacion(
    typeof filtroEvento === "number" ? filtroEvento : 0,
  );

  const {
    data: pagoDetalle,
    isLoading: pagoDetalleLoading,
    refetch: refetchPago,
  } = usePagoByReserva(reservaSeleccionada?.idReserva);

  const eventosOptions =
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    eventos?.map((e: any) => ({
      value: String(e.idEvento),
      label: e.nombre,
    })) || [];

  const reservasSinPago = reservas?.filter(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (r: any) =>
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      !pagosConReserva.some((pr: any) => pr.reserva.idReserva === r.idReserva),
  );
  const reservasOptions =
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    reservasSinPago?.map((r: any) => ({
      value: String(r.idReserva),
      label: `#${r.idReserva} - ${r.cliente?.nombre} ${r.cliente?.apellido}`,
    })) || [];

  const totalRecaudado = pagosConReserva.reduce(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (sum: number, pr: any) => sum + (pr.pago?.monto || 0),
    0,
  );
  const totalReservas = pagosConReserva.length;

  const efectivo = pagosConReserva
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .filter((pr: any) => pr.pago?.metodo?.nombre === "Efectivo")
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .reduce((sum: number, pr: any) => sum + (pr.pago?.monto || 0), 0);
  const yape = pagosConReserva
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .filter((pr: any) => pr.pago?.metodo?.nombre === "Yape")
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .reduce((sum: number, pr: any) => sum + (pr.pago?.monto || 0), 0);
  const transferencia = pagosConReserva
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .filter((pr: any) => pr.pago?.metodo?.nombre === "Transferencia")
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .reduce((sum: number, pr: any) => sum + (pr.pago?.monto || 0), 0);
  const totalYapeTransfer = yape + transferencia;
  const pendientes = reservasSinPago?.length || 0;
  const montoPendiente = pendientes * 50;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = async (data: any) => {
    await createPago(data);
    setModalOpen(false);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const verDetallePago = async (reserva: any) => {
    setReservaSeleccionada(reserva);
    setDetallePagoOpen(true);
    await refetchPago();
  };

  const generarReportePDF = async () => {
    setGenerandoPDF(true);
    try {
      const eventoNombre =
        filtroEvento === "todos"
          ? "Todos los eventos"
          : // eslint-disable-next-line @typescript-eslint/no-explicit-any
            eventos?.find((e: any) => e.idEvento === filtroEvento)?.nombre ||
            "Evento seleccionado";

      const doc = (
        <PagoReportPDF
          eventoNombre={eventoNombre}
          recaudacion={
            recaudacion || { total_recaudado: totalRecaudado, por_metodo: [] }
          }
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          reservas={pagosConReserva.map((pr: any) => pr.reserva)}
        />
      );

      const blob = await pdf(doc).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `reporte_pagos_${eventoNombre.replace(/\s+/g, "_")}_${format(
        new Date(),
        "yyyy-MM-dd_HHmm",
      )}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error al generar PDF:", error);
      alert("Hubo un error al generar el reporte.");
    } finally {
      setGenerandoPDF(false);
    }
  };

  const generarDetallePDF = async () => {
    if (!pagoDetalle?.pago) {
      alert("No hay información de pago para generar el comprobante.");
      return;
    }
    setGenerandoDetallePDF(true);
    try {
      const doc = <PagoDetalleReportPDF pago={pagoDetalle.pago} />;
      const blob = await pdf(doc).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `comprobante_${pagoDetalle.pago.comprobante}_${format(
        new Date(),
        "yyyy-MM-dd_HHmm",
      )}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error al generar comprobante:", error);
      alert("Hubo un error al generar el comprobante.");
    } finally {
      setGenerandoDetallePDF(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Pagos y recaudación</h1>
          <p className="text-sm opacity-50">
            Listado completo de pagos registrados
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={generarReportePDF}
            loading={generandoPDF}
          >
            <i className="bx bxs-file-pdf mr-1"></i>
            Reporte PDF
          </Button>
          <Button variant="primary" onClick={() => setModalOpen(true)}>
            Registrar pago
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
        <div className="w-full md:w-64">
          <Select
            label="Filtrar por evento"
            options={[
              { value: "todos", label: "Todos los eventos" },
              ...eventosOptions,
            ]}
            value={String(filtroEvento)}
            onChange={(e) =>
              setFiltroEvento(
                e.target.value === "todos" ? "todos" : Number(e.target.value),
              )
            }
          />
        </div>
        <div className="text-sm opacity-50">
          {totalReservas} pagos · {totalRecaudado.toFixed(2)} S/ recaudado
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-primary text-primary-content">
          <p className="text-sm opacity-80">Total recaudado</p>
          <p className="text-2xl font-bold">
            S/ {totalRecaudado.toFixed(2) || "0.00"}
          </p>
        </Card>
        <Card>
          <p className="text-sm opacity-50">Efectivo</p>
          <p className="text-2xl font-bold">S/ {efectivo.toFixed(2)}</p>
        </Card>
        <Card>
          <p className="text-sm opacity-50">Yape / Transfer.</p>
          <p className="text-2xl font-bold">
            S/ {totalYapeTransfer.toFixed(2)}
          </p>
        </Card>
        <Card>
          <p className="text-sm opacity-50">Pendientes de pago</p>
          <p className="text-2xl font-bold">{pendientes} reservas</p>
          <p className="text-xs opacity-50">
            S/ {montoPendiente.toFixed(2)} estimado
          </p>
        </Card>
      </div>

      <Card title="Historial de pagos">
        <div className="overflow-x-auto">
          <table className="table table-zebra text-center">
            <thead>
              <tr>
                <th className="text-center">Comprobante</th>
                <th className="text-center">Cliente</th>
                <th className="text-center">Área</th>
                <th className="text-center">Monto</th>
                <th className="text-center">Método</th>
                <th className="text-center">Fecha</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {pagosConReserva.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center opacity-50">
                    No hay pagos registrados
                  </td>
                </tr>
              ) : (
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                pagosConReserva.map((pr: any) => (
                  <tr key={pr.pago.idPago}>
                    <td className="text-center">{pr.pago.comprobante}</td>
                    <td className="text-center">
                      {pr.reserva.cliente?.nombre}{" "}
                      {pr.reserva.cliente?.apellido}
                    </td>
                    <td className="text-center">{pr.reserva.area?.nombre}</td>
                    <td className="text-center font-semibold">
                      S/ {pr.pago.monto.toFixed(2)}
                    </td>
                    <td className="text-center">{pr.pago.metodo?.nombre}</td>
                    <td className="text-center">
                      {format(new Date(pr.pago.fechaPago), "dd/MM/yyyy HH:mm", {
                        locale: es,
                      })}
                    </td>
                    <td className="text-center">
                      <button
                        className="btn btn-ghost btn-xs"
                        onClick={() => verDetallePago(pr.reserva)}
                      >
                        Ver detalle
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Registrar pago"
        size="lg"
      >
        <PagoForm
          onSubmit={handleSubmit}
          onCancel={() => setModalOpen(false)}
          isLoading={isCreating}
          reservas={reservasOptions}
          metodos={METODOS_PAGO}
        />
      </Modal>

      {/* ✅ Modal de detalle con limpieza de reservaSeleccionada al cerrar */}
      <DetallePagoModal
        open={detallePagoOpen}
        onClose={() => {
          setDetallePagoOpen(false);
          setReservaSeleccionada(null); // 👈 Limpiar al cerrar
        }}
        pagoDetalle={pagoDetalle?.pago}
        isLoading={pagoDetalleLoading}
        onGenerarPDF={generarDetallePDF}
        generandoPDF={generandoDetallePDF}
      />
    </div>
  );
};
