import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, Button, Modal, Spinner } from "@/components/common";
import { useReservas } from "@/Hooks/useReservas";
import { clientesService } from "@/Services/clientes.service";
import { eventosService } from "@/Services/eventos.service";
import { areasService } from "@/Services/areas.service";
import { ReservaForm } from "@/components/Forms/ReservaForm";
import { ClientesList } from "./ClientesList";


export const ReservasList = () => {
  const {
    reservas,
    isLoading,
    createReserva,
    updateEstado,
    deleteReserva,
    isCreating,
  } = useReservas();

  const [modalOpen, setModalOpen] = useState(false);
  const [clientesModalOpen, setClientesModalOpen] = useState(false);

  const {
    data: clientes,
    isLoading: clientesLoading,
    refetch,
  } = useQuery({
    queryKey: ["clientes"],
    queryFn: () => clientesService.getAll().then((res) => res.data),
  });

  const { data: eventos, isLoading: eventosLoading } = useQuery({
    queryKey: ["eventos"],
    queryFn: () => eventosService.getAll().then((res) => res.data),
  });

  const { data: areas, isLoading: areasLoading } = useQuery({
    queryKey: ["areas"],
    queryFn: () => areasService.getAll().then((res) => res.data),
  });

  const userId = 1;

  const openCreateModal = () => setModalOpen(true);

  const openClientesModal = () => setClientesModalOpen(true);

  const closeClientesModal = () => setClientesModalOpen(false);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = async (data: any) => {
    await createReserva(data);
    setModalOpen(false);
    await refetch();
  };

  const handleChangeEstado = async (id: number, estadoId: number) => {
    await updateEstado({ id, id_estado: estadoId });
  };

  const handleDelete = async (id: number) => {
    if (confirm("¿Cancelar esta reserva?")) {
      await deleteReserva(id);
    }
  };

  // Filtrar clientes para excluir el ID 1 (cliente por defecto)
  const clientesFiltrados =
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    clientes?.filter((c: any) => c.idCliente !== 1) || [];

  const clientesOptions =
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    clientesFiltrados.map((c: any) => ({
      value: String(c.idCliente),
      label: `${c.nombre} ${c.apellido} - ${c.dni}`,
    })) || [];

  const eventosOptions =
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    eventos?.map((e: any) => ({
      value: String(e.idEvento),
      label: e.nombre,
    })) || [];

  const areasOptions =
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    areas?.map((a: any) => ({
      value: String(a.idArea),
      label: `${a.nombre} (Cap: ${a.capacidad})`,
    })) || [];

  if (isLoading || clientesLoading || eventosLoading || areasLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Gestión de reservas</h1>
        <div className="flex gap-2">
          <Button variant="primary" onClick={openClientesModal}>
            Clientes
          </Button>
          <Button variant="primary" onClick={openCreateModal}>
            Nueva reserva
          </Button>
        </div>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="table table-zebra">
            <thead>
              <tr>
                <th className="text-center">Cliente</th>
                <th className="text-center">DNI</th>
                <th className="text-center">Número</th>
                <th className="text-center">Evento</th>
                <th className="text-center">Área</th>
                <th className="text-center">Pers.</th>
                <th className="text-center">Estado</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {reservas.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center opacity-50">
                    No hay reservas registradas
                  </td>
                </tr>
              ) : (
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                reservas.map((r: any) => {
                  const estado = r.estado?.nombre || "";

                  return (
                    <tr key={r.idReserva}>
                      <td className="text-center">
                        {r.cliente?.nombre} {r.cliente?.apellido}
                      </td>
                      <td className="text-center">{r.cliente?.dni}</td>
                      <td className="text-center">
                        {r.observacion || "No registrado"}
                      </td>
                      <td className="text-center">{r.evento?.nombre}</td>
                      <td className="text-center">{r.area?.nombre}</td>
                      <td className="text-center">{r.cantidadPersonas}</td>
                      <td className="text-center">
                        <span
                          className={`badge ${
                            estado === "confirmada"
                              ? "badge-success"
                              : estado === "pendiente"
                                ? "badge-warning"
                                : estado === "asistio"
                                  ? "badge-info"
                                  : estado === "cancelada"
                                    ? "badge-ghost text-red-500"
                                    : "badge-ghost"
                          }`}
                        >
                          {estado || "sin estado"}
                        </span>
                      </td>
                      <td className="text-center">
                        {estado === "pendiente" && (
                          <>
                            <button
                              className="btn btn-ghost btn-xs"
                              onClick={() => handleChangeEstado(r.idReserva, 2)}
                            >
                              Confirmar
                            </button>
                            <button
                              className="btn btn-ghost btn-xs text-error"
                              onClick={() => handleDelete(r.idReserva)}
                            >
                              Cancelar
                            </button>
                          </>
                        )}
                        {estado === "confirmada" && (
                          <button
                            className="btn btn-ghost btn-xs"
                            onClick={() => handleChangeEstado(r.idReserva, 3)}
                          >
                            Marcar asistencia
                          </button>
                        )}
                        {estado === "asistio" && (
                          <span className="text-xs opacity-50">Completada</span>
                        )}
                        {estado === "cancelada" && (
                          <span className="text-xs opacity-50">Cancelada</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Modal para nueva reserva */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Nueva reserva"
      >
        <ReservaForm
          key="reserva-form"
          onSubmit={handleSubmit}
          onCancel={() => setModalOpen(false)}
          isLoading={isCreating}
          clientes={clientesOptions}
          eventos={eventosOptions}
          areas={areasOptions}
          idUsuario={userId}
        />
      </Modal>

      {/* Modal para gestión de clientes */}
      <Modal
        open={clientesModalOpen}
        onClose={closeClientesModal}
        title="Gestión de clientes"
        size="xl"
      >
        <ClientesList onClose={closeClientesModal} />
      </Modal>
    </div>
  );
};
