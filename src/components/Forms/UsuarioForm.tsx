// src/components/forms/UsuarioForm.tsx
import { useState, useEffect } from "react";
import { Input, Select, Button } from "@/components/common";
import { toast } from "sonner";

interface UsuarioFormData {
  nombre: string;
  usuario: string;
  password: string;
  rol: string;
  activo: boolean;
}

interface UsuarioFormProps {
  initialData?: UsuarioFormData;
  onSubmit: (data: UsuarioFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
  isEditing?: boolean;
}

const roles = [
  { value: "admin", label: "Administrador" },
  { value: "cajero", label: "Cajero" },
];

export const UsuarioForm = ({
  initialData,
  onSubmit,
  onCancel,
  isLoading,
  isEditing = false,
}: UsuarioFormProps) => {
  const [formData, setFormData] = useState<UsuarioFormData>({
    nombre: "",
    usuario: "",
    password: "",
    rol: "cajero",
    activo: true,
  });

  useEffect(() => {
    if (initialData) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData((prev) => {
        const prevStr = JSON.stringify(prev);
        const newStr = JSON.stringify(initialData);
        if (prevStr !== newStr) {
          return initialData;
        }
        return prev;
      });
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      setFormData({
        ...formData,
        [name]: (e.target as HTMLInputElement).checked,
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const validateForm = () => {
    if (!formData.nombre.trim()) {
      toast.error("El nombre es obligatorio");
      return false;
    }
    if (!formData.usuario.trim()) {
      toast.error("El nombre de usuario es obligatorio");
      return false;
    }
    if (!isEditing && !formData.password.trim()) {
      toast.error("La contraseña es obligatoria para nuevos usuarios");
      return false;
    }
    if (!formData.rol) {
      toast.error("Selecciona un rol");
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Nombre completo"
        name="nombre"
        value={formData.nombre}
        onChange={handleChange}
        placeholder="Ej: Juan Pérez"
        required
      />
      <Input
        label="Usuario"
        name="usuario"
        value={formData.usuario}
        onChange={handleChange}
        placeholder="Ej: juanperez"
        required
      />
      {!isEditing && (
        <Input
          label="Contraseña"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Mínimo 6 caracteres"
          required
        />
      )}
      <Select
        label="Rol"
        name="rol"
        options={roles.map((r) => ({ value: r.value, label: r.label }))}
        value={formData.rol}
        onChange={handleChange}
        required
      />
      <div className="form-control">
        <label className="label cursor-pointer">
          <span className="label-text">Activo</span>
          <input
            type="checkbox"
            name="activo"
            checked={formData.activo}
            onChange={handleChange}
            className="checkbox"
          />
        </label>
      </div>
      <div className="flex justify-end gap-2 pt-4">
        <Button variant="ghost" onClick={onCancel} type="button">
          Cancelar
        </Button>
        <Button type="submit" loading={isLoading}>
          {isEditing ? "Actualizar" : "Crear"}
        </Button>
      </div>
    </form>
  );
};
