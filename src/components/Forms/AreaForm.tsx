import { useState, useEffect } from "react";
import { Input, Select, Button } from "@/components/common";
import { toast } from "sonner";

interface AreaFormData {
  nombre: string;
  id_tipo: number;
  piso: number;
  capacidad: number;
  precio_base: number;
  reservable: boolean;
  estado: string;
}

interface AreaFormProps {
  initialData?: AreaFormData;
  onSubmit: (data: AreaFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
  tipos: { value: string; label: string }[]; // value ahora es string
}

export const AreaForm = ({
  initialData,
  onSubmit,
  onCancel,
  isLoading,
  tipos,
}: AreaFormProps) => {
  const [formData, setFormData] = useState<AreaFormData>({
    nombre: "",
    id_tipo: 0,
    piso: 1,
    capacidad: 0,
    precio_base: 0,
    reservable: true,
    estado: "activa",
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
    const { name, value} = e.target;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let parsed: any = value;

    // Convertir a número para los campos numéricos
    if (
      name === "id_tipo" ||
      name === "piso" ||
      name === "capacidad" ||
      name === "precio_base"
    ) {
      parsed = parseFloat(value);
    } else if (name === "reservable") {
      parsed = (e.target as HTMLInputElement).checked;
    }
    setFormData({ ...formData, [name]: parsed });
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, reservable: e.target.checked });
  };

  const validateForm = () => {
    if (!formData.nombre.trim()) {
      toast.error("El nombre es obligatorio");
      return false;
    }
    if (!formData.id_tipo) {
      toast.error("Selecciona un tipo de área");
      return false;
    }
    if (formData.piso < 1) {
      toast.error("El piso debe ser al menos 1");
      return false;
    }
    if (formData.capacidad < 0) {
      toast.error("La capacidad no puede ser negativa");
      return false;
    }
    if (formData.precio_base < 0) {
      toast.error("El precio base no puede ser negativo");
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
        label="Nombre del área"
        name="nombre"
        value={formData.nombre}
        onChange={handleChange}
        placeholder="Ej: Zona VIP"
        required
      />
      <Select
        label="Tipo"
        name="id_tipo"
        options={tipos}
        value={String(formData.id_tipo)} // convertir a string para el Select
        onChange={handleChange}
        required
      />
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Piso"
          type="number"
          name="piso"
          value={formData.piso}
          onChange={handleChange}
          min="1"
          required
        />
        <Input
          label="Capacidad (personas)"
          type="number"
          name="capacidad"
          value={formData.capacidad}
          onChange={handleChange}
          min="0"
          required
        />
      </div>
      <Input
        label="Precio base (S/)"
        type="number"
        name="precio_base"
        value={formData.precio_base}
        onChange={handleChange}
        min="0"
        step="0.01"
        required
      />
      <div className="form-control">
        <label className="label cursor-pointer">
          <span className="label-text">Reservable</span>
          <input
            type="checkbox"
            checked={formData.reservable}
            onChange={handleCheckboxChange}
            className="checkbox"
          />
        </label>
      </div>
      <Select
        label="Estado"
        name="estado"
        options={[
          { value: "activa", label: "Activa" },
          { value: "inactiva", label: "Inactiva" },
        ]}
        value={formData.estado}
        onChange={handleChange}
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
