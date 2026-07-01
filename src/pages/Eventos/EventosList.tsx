import { useState } from "react";
import { Card, Button, Modal, Spinner } from "@/components/common";
import { useEventos } from "@/Hooks/useEventos";
import { EventoForm } from "@/components/Forms/EventoForm";

export const EventosList = () => {
  const {
    eventos,
    isLoading,
    createEvento,
    updateEvento,
    deleteEvento,
    isCreating,
    isUpdating,
    isDeleting,
  } = useEventos();
  const [modalOpen, setModalOpen] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [editingEvento, setEditingEvento] = useState<any>(null);

  const openCreateModal = () => {
    setEditingEvento(null);
    setModalOpen(true);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const openEditModal = (evento: any) => {
    setEditingEvento(evento);
    setModalOpen(true);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = async (data: any) => {
    if (editingEvento) {
      await updateEvento({ id: editingEvento.idEvento, data });
    } else {
      await createEvento(data);
    }
    setModalOpen(false);
    setEditingEvento(null);
  };

  const handleDelete = async (id: number) => {
    if (confirm("¿Estás seguro de cancelar este evento?")) {
      await deleteEvento(id);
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
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Todos los eventos</h1>
          <p className="text-sm opacity-50 mt-1">
            Horario de apertura: 8:00 PM - 3:00 AM
          </p>
        </div>
        <Button variant="primary" onClick={openCreateModal}>
          Crear evento
        </Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="table table-zebra">
            <thead>
              <tr>
                <th className="text-center">Nombre del evento</th>
                <th className="text-center">Fecha</th>
                <th className="text-center">Horario</th>
                <th className="text-center">Estado</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {eventos.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center opacity-50">
                    No hay eventos registrados
                  </td>
                </tr>
              ) : (
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                eventos.map((e: any) => (
                  <tr key={e.idEvento}>
                    <td className="text-center">{e.nombre}</td>
                    <td className="text-center">{e.fecha}</td>
                    <td className="text-center">
                      {e.horaInicio} - {e.horaFin}
                    </td>
                    <td className="text-center">
                      <span
                        className={`badge ${
                          e.estado === "activo"
                            ? "badge-success"
                            : e.estado === "programado"
                              ? "badge-info"
                              : e.estado === "finalizado"
                                ? "badge-warning"
                                : "badge-ghost"
                        }`}
                      >
                        {e.estado}
                      </span>
                    </td>
                    <td className="text-center">
                      <button
                        className="btn btn-ghost btn-xs"
                        onClick={() => openEditModal(e)}
                        disabled={isDeleting}
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-ghost btn-xs text-error"
                        onClick={() => handleDelete(e.idEvento)}
                        disabled={isDeleting}
                      >
                        Cancelar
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
        onClose={() => {
          setModalOpen(false);
          setEditingEvento(null);
        }}
        title={editingEvento ? "Editar evento" : "Nuevo evento"}
      >
        <EventoForm
          key={editingEvento?.idEvento || "create"}
          initialData={
            editingEvento
              ? {
                  nombre: editingEvento.nombre,
                  fecha: editingEvento.fecha,
                  hora_inicio: editingEvento.horaInicio,
                  hora_fin: editingEvento.horaFin,
                  descripcion: editingEvento.descripcion,
                  estado: editingEvento.estado,
                }
              : undefined
          }
          onSubmit={handleSubmit}
          onCancel={() => {
            setModalOpen(false);
            setEditingEvento(null);
          }}
          isLoading={isCreating || isUpdating}
        />
      </Modal>
    </div>
  );
};
