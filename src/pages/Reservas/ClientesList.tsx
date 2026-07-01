import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, Button, Modal, Spinner } from "@/components/common";
import { clientesService } from "@/Services/clientes.service";
import { ClienteForm } from "@/components/Forms/ClienteForm";
import { toast } from "sonner";

interface ClientesListProps {
  onClose?: () => void;
}

export const ClientesList = ({ onClose }: ClientesListProps) => {
  const [formModalOpen, setFormModalOpen] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [editingCliente, setEditingCliente] = useState<any>(null);

  const {
    data: clientes,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["clientes"],
    queryFn: () => clientesService.getAll().then((res) => res.data),
  });

  const openCreateModal = () => {
    setEditingCliente(null);
    setFormModalOpen(true);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const openEditModal = (cliente: any) => {
    setEditingCliente(cliente);
    setFormModalOpen(true);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = async (data: any) => {
    try {
      if (editingCliente) {
        await clientesService.update(editingCliente.idCliente, data);
        toast.success("Cliente actualizado correctamente");
      } else {
        await clientesService.create(data);
        toast.success("Cliente creado correctamente");
      }
      await refetch();
      setFormModalOpen(false);
      setEditingCliente(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Error al guardar cliente");
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("¿Estás seguro de eliminar este cliente?")) {
      try {
        await clientesService.delete(id);
        await refetch();
        toast.success("Cliente eliminado correctamente");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (error: any) {
        toast.error(error.response?.data?.error || "Error al eliminar cliente");
      }
    }
  };

  // Filtrar clientes para excluir el ID 1 (cliente por defecto)
  const clientesFiltrados =
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    clientes?.filter((c: any) => c.idCliente !== 1) || [];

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
        <h2 className="text-xl font-bold">Clientes registrados</h2>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={onClose}>
            ← Volver
          </Button>
          <Button variant="primary" onClick={openCreateModal}>
            Agregar cliente
          </Button>
        </div>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="table table-zebra">
            <thead>
              <tr>
                <th className="text-center">Nombre</th>
                <th className="text-center">Apellido</th>
                <th className="text-center">DNI</th>
                <th className="text-center">Celular</th>
                <th className="text-center">Email</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {clientesFiltrados.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center opacity-50">
                    No hay clientes registrados
                  </td>
                </tr>
              ) : (
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                clientesFiltrados.map((cliente: any) => (
                  <tr key={cliente.idCliente}>
                    <td className="text-center">{cliente.nombre}</td>
                    <td className="text-center">{cliente.apellido}</td>
                    <td className="text-center">{cliente.dni}</td>
                    <td className="text-center">{cliente.celular}</td>
                    <td className="text-center">{cliente.email || "-"}</td>
                    <td className="text-center">
                      <button
                        className="btn btn-ghost btn-xs"
                        onClick={() => openEditModal(cliente)}
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-ghost btn-xs text-error"
                        onClick={() => handleDelete(cliente.idCliente)}
                      >
                        Eliminar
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
        open={formModalOpen}
        onClose={() => {
          setFormModalOpen(false);
          setEditingCliente(null);
        }}
        title={editingCliente ? "Editar cliente" : "Nuevo cliente"}
      >
        <ClienteForm
          key={editingCliente?.idCliente || "create"}
          initialData={
            editingCliente
              ? {
                  nombre: editingCliente.nombre,
                  apellido: editingCliente.apellido,
                  dni: editingCliente.dni,
                  celular: editingCliente.celular,
                  email: editingCliente.email || "",
                }
              : undefined
          }
          onSubmit={handleSubmit}
          onCancel={() => {
            setFormModalOpen(false);
            setEditingCliente(null);
          }}
        />
      </Modal>
    </div>
  );
};
