// src/pages/Usuarios/UsuariosList.tsx
import { useState } from "react";
import {
  Card,
  Button,
  Modal,
  Spinner,

} from "@/components/common";

import { useUsuarios } from "@/Hooks/useUsuarios";
import { UsuarioForm } from "@/components/Forms/UsuarioForm";
import { ConfirmModal } from "@/components/common/ConfirmModal";

export const UsuariosList = () => {
  const {
    usuarios,
    isLoading,
    createUsuario,
    updateUsuario,
    deleteUsuario,
    isCreating,
    isUpdating,
    isDeleting,
  } = useUsuarios();
  const [modalOpen, setModalOpen] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [editingUser, setEditingUser] = useState<any>(null);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<number | null>(null);

  const openCreateModal = () => {
    setEditingUser(null);
    setModalOpen(true);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const openEditModal = (user: any) => {
    setEditingUser(user);
    setModalOpen(true);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = async (data: any) => {
    if (editingUser) {
      await updateUsuario({ id: editingUser.idUsuario, data });
    } else {
      await createUsuario(data);
    }
    setModalOpen(false);
    setEditingUser(null);
  };

  const handleDeleteClick = (id: number) => {
    setUserToDelete(id);
    setConfirmModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (userToDelete !== null) {
      await deleteUsuario(userToDelete);
      setUserToDelete(null);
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
        <h1 className="text-2xl font-bold">Usuarios del sistema</h1>
        <Button variant="primary" onClick={openCreateModal}>
          Crear usuario
        </Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="table table-zebra text-center">
            <thead>
              <tr>
                <th className="text-center">Nombre</th>
                <th className="text-center">Usuario</th>
                <th className="text-center">Rol</th>
                <th className="text-center">Estado</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center opacity-50">
                    No hay usuarios registrados
                  </td>
                </tr>
              ) : (
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                usuarios.map((u: any) => (
                  <tr key={u.idUsuario}>
                    <td className="text-center">{u.nombre}</td>
                    <td className="text-center">{u.usuario}</td>
                    <td className="text-center">{u.rol}</td>
                    <td className="text-center">
                      <span
                        className={`badge ${u.activo ? "badge-success" : "badge-ghost"}`}
                      >
                        {u.activo ? "activo" : "inactivo"}
                      </span>
                    </td>
                    <td className="text-center">
                      <button
                        className="btn btn-ghost btn-xs"
                        onClick={() => openEditModal(u)}
                        disabled={isDeleting}
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-ghost btn-xs text-error"
                        onClick={() => handleDeleteClick(u.idUsuario)}
                        disabled={isDeleting}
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
        <p className="text-xs opacity-50 mt-4 text-center">
          Solo los administradores pueden crear, editar o eliminar usuarios.
        </p>
      </Card>

      <Modal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingUser(null);
        }}
        title={editingUser ? "Editar usuario" : "Crear usuario"}
      >
        <UsuarioForm
          initialData={
            editingUser
              ? {
                  nombre: editingUser.nombre,
                  usuario: editingUser.usuario,
                  password: "",
                  rol: editingUser.rol,
                  activo: editingUser.activo,
                }
              : undefined
          }
          onSubmit={handleSubmit}
          onCancel={() => {
            setModalOpen(false);
            setEditingUser(null);
          }}
          isLoading={isCreating || isUpdating}
          isEditing={!!editingUser}
        />
      </Modal>

      <ConfirmModal
        open={confirmModalOpen}
        onClose={() => {
          setConfirmModalOpen(false);
          setUserToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Eliminar usuario"
        message="¿Estás seguro de que deseas eliminar este usuario? Esta acción no se puede deshacer."
        confirmText="Eliminar"
        variant="danger"
      />
    </div>
  );
};
