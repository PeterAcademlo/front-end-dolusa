import { useState } from "react";
import {
  Card,
  Button,
  Modal,
  Spinner,

} from "@/components/common";
import { useAreas } from "@/Hooks/useAreas";
import { AreaForm } from "@/components/Forms/AreaForm";
import { ConfirmModal } from "@/components/common/ConfirmModal";
// import { tiposService } from '@/Services/tipos.service';

const TIPOS_MOCK = [
  { value: 1, label: "Pista" },
  { value: 2, label: "Barra" },
  { value: 3, label: "VIP" },
  { value: 4, label: "Terraza" },
  { value: 5, label: "Lounge" },
  { value: 6, label: "Servicio" },
];

export const AreasList = () => {
  const {
    areas,
    isLoading,
    createArea,
    updateArea,
    deleteArea,
    isCreating,
    isUpdating,
    isDeleting,
  } = useAreas();
  const [modalOpen, setModalOpen] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [editingArea, setEditingArea] = useState<any>(null);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [areaToDelete, setAreaToDelete] = useState<number | null>(null);

  const tiposOptions = TIPOS_MOCK;

  const openCreateModal = () => {
    setEditingArea(null);
    setModalOpen(true);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const openEditModal = (area: any) => {
    setEditingArea(area);
    setModalOpen(true);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = async (data: any) => {
    if (editingArea) {
      await updateArea({ id: editingArea.idArea, data });
    } else {
      await createArea(data);
    }
    setModalOpen(false);
    setEditingArea(null);
  };

  const handleDeleteClick = (id: number) => {
    setAreaToDelete(id);
    setConfirmModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (areaToDelete !== null) {
      await deleteArea(areaToDelete);
      setAreaToDelete(null);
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
        <h1 className="text-2xl font-bold">Áreas de la discoteca</h1>
        <Button variant="primary" onClick={openCreateModal}>
          Nueva área
        </Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="table table-zebra text-center">
            <thead>
              <tr>
                <th className="text-center">#</th>
                <th className="text-center">Nombre</th>
                <th className="text-center">Tipo</th>
                <th className="text-center">Piso</th>
                <th className="text-center">Cap.</th>
                <th className="text-center">Precio</th>
                <th className="text-center">Reservable</th>
                <th className="text-center">Estado</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {areas.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center opacity-50">
                    No hay áreas registradas
                  </td>
                </tr>
              ) : (
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                areas.map((a: any) => {
                  const tipoLabel =
                    tiposOptions.find((t) => t.value === a.tipo?.idTipo)
                      ?.label ||
                    a.tipo?.nombre ||
                    "—";
                  return (
                    <tr key={a.idArea}>
                      <td className="text-center">{a.idArea}</td>
                      <td className="text-center">{a.nombre}</td>
                      <td className="text-center">{tipoLabel}</td>
                      <td className="text-center">{a.piso}</td>
                      <td className="text-center">{a.capacidad || "-"}</td>
                      <td className="text-center">
                        S/ {a.precioBase?.toFixed(2) || "0.00"}
                      </td>
                      <td className="text-center">
                        {a.reservable ? "Sí" : "No"}
                      </td>
                      <td className="text-center">
                        <span
                          className={`badge ${a.estado === "activa" ? "badge-success" : "badge-ghost"}`}
                        >
                          {a.estado}
                        </span>
                      </td>
                      <td className="text-center">
                        <button
                          className="btn btn-ghost btn-xs"
                          onClick={() => openEditModal(a)}
                          disabled={isDeleting}
                        >
                          Editar
                        </button>
                        <button
                          className="btn btn-ghost btn-xs text-error"
                          onClick={() => handleDeleteClick(a.idArea)}
                          disabled={isDeleting}
                        >
                          {a.estado === "activa" ? "Desactivar" : "Activar"}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingArea(null);
        }}
        title={editingArea ? "Editar área" : "Nueva área"}
      >
        <AreaForm
          initialData={
            editingArea
              ? {
                  nombre: editingArea.nombre,
                  id_tipo: editingArea.tipo?.idTipo || 0,
                  piso: editingArea.piso,
                  capacidad: editingArea.capacidad,
                  precio_base: editingArea.precioBase,
                  reservable: editingArea.reservable,
                  estado: editingArea.estado,
                }
              : undefined
          }
          onSubmit={handleSubmit}
          onCancel={() => {
            setModalOpen(false);
            setEditingArea(null);
          }}
          isLoading={isCreating || isUpdating}
          tipos={tiposOptions}
        />
      </Modal>


      <ConfirmModal
        open={confirmModalOpen}
        onClose={() => {
          setConfirmModalOpen(false);
          setAreaToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Desactivar área"
        message={`¿Estás seguro de que deseas desactivar esta área? El estado pasará a "inactiva".`}
        confirmText="Desactivar"
        variant="danger"
      />
    </div>
  );
};
