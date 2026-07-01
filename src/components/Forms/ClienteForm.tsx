import { useState } from "react";
import { Input, Button } from "@/components/common";
import { toast } from "sonner";

interface ClienteFormData {
  nombre: string;
  apellido: string;
  dni: string;
  celular: string;
  email: string;
}

interface ClienteFormProps {
  initialData?: ClienteFormData;
  onSubmit: (data: ClienteFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export const ClienteForm = ({
  initialData,
  onSubmit,
  onCancel,
  isLoading = false,
}: ClienteFormProps) => {
  const [formData, setFormData] = useState<ClienteFormData>(() => ({
    nombre: initialData?.nombre || "",
    apellido: initialData?.apellido || "",
    dni: initialData?.dni || "",
    celular: initialData?.celular || "",
    email: initialData?.email || "",
  }));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    // Limpiar DNI (solo números, máximo 8 dígitos)
    if (name === "dni") {
      const cleaned = value.replace(/\D/g, "").slice(0, 8);
      setFormData({ ...formData, [name]: cleaned });
      return;
    }

    // Limpiar celular (solo números, máximo 9 dígitos)
    if (name === "celular") {
      const cleaned = value.replace(/\D/g, "").slice(0, 9);
      setFormData({ ...formData, [name]: cleaned });
      return;
    }

    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    if (!formData.nombre.trim()) {
      toast.error("El nombre es obligatorio");
      return false;
    }
    if (!formData.apellido.trim()) {
      toast.error("El apellido es obligatorio");
      return false;
    }
    if (!formData.dni || formData.dni.length !== 8) {
      toast.error("Ingresa un DNI válido (8 dígitos)");
      return false;
    }
    if (!formData.celular || formData.celular.length !== 9) {
      toast.error("Ingresa un celular válido (9 dígitos)");
      return false;
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error("Ingresa un email válido");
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
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Nombre"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          placeholder="Ej: Juan"
          required
        />
        <Input
          label="Apellido"
          name="apellido"
          value={formData.apellido}
          onChange={handleChange}
          placeholder="Ej: Pérez"
          required
        />
      </div>
      <Input
        label="DNI"
        name="dni"
        type="text"
        value={formData.dni}
        onChange={handleChange}
        placeholder="Ej: 12345678"
        maxLength={8}
        required
      />
      <Input
        label="Celular"
        name="celular"
        type="tel"
        value={formData.celular}
        onChange={handleChange}
        placeholder="Ej: 987654321"
        maxLength={9}
        required
      />
      <Input
        label="Email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Ej: juan.perez@email.com"
      />
      <div className="flex justify-end gap-2 pt-4">
        <Button variant="ghost" onClick={onCancel} type="button">
          Cancelar
        </Button>
        <Button type="submit" loading={isLoading}>
          {initialData ? "Actualizar" : "Crear"}
        </Button>
      </div>
    </form>
  );
};
