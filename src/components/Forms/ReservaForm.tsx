import { useState } from "react";
import { Input, Select, Button, Spinner } from "@/components/common";
import { toast } from "sonner";
import api from "@/Services/api";

interface ReservaFormData {
  id_cliente: number;
  id_evento: number;
  id_area: number;
  cantidad_personas: number;
  observacion: string;
}

interface ReservaFormProps {
  initialData?: ReservaFormData;
  onSubmit: (data: ReservaFormData & { id_usuario: number }) => void;
  onCancel: () => void;
  isLoading?: boolean;
  clientes: { value: string; label: string }[];
  eventos: { value: string; label: string }[];
  areas: { value: string; label: string }[];
  idUsuario: number;
}

export const ReservaForm = ({
  initialData,
  onSubmit,
  onCancel,
  isLoading,
  clientes,
  eventos,
  areas,
  idUsuario,
}: ReservaFormProps) => {
  const [formData, setFormData] = useState<ReservaFormData>(() => ({
    id_cliente: initialData?.id_cliente || 0,
    id_evento: initialData?.id_evento || 0,
    id_area: initialData?.id_area || 0,
    cantidad_personas: initialData?.cantidad_personas || 1,
    observacion: initialData?.observacion || "",
  }));

  const [areaDisponible, setAreaDisponible] = useState<boolean | null>(null);
  const [verificando, setVerificando] = useState(false);

  const clientesConOpcionEspecial = [
    { value: "0", label: "No soy cliente" },
    ...clientes,
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let parsed: any = value;

    if (name === "id_cliente" || name === "id_evento" || name === "id_area") {
      parsed = parseInt(value, 10);
    } else if (name === "cantidad_personas") {
      parsed = parseInt(value, 10);
    } else if (name === "observacion") {
      parsed = value.replace(/\D/g, "").slice(0, 9);
    }

    setFormData({ ...formData, [name]: parsed });
    if (name === "id_evento" || name === "id_area") {
      setAreaDisponible(null);
    }
  };

  const verificarDisponibilidad = async () => {
    if (formData.id_evento && formData.id_area) {
      setVerificando(true);
      try {
        const res = await api.get(
          `/api/areas/${formData.id_area}/disponibilidad?evento=${formData.id_evento}`,
        );
        setAreaDisponible(res.data.disponible);
        if (!res.data.disponible) {
          toast.error("Esta área ya está reservada para este evento");
        }
      } catch {
        toast.error("Error al verificar disponibilidad");
      } finally {
        setVerificando(false);
      }
    }
  };

  const handleBlur = () => {
    verificarDisponibilidad();
  };

  const validateForm = () => {
    // ✅ Validar cliente - Permitir 0 (No soy cliente)
    if (formData.id_cliente === undefined || formData.id_cliente === null) {
      toast.error("Selecciona un cliente o 'No soy cliente'");
      return false;
    }

    if (!formData.id_evento) {
      toast.error("Selecciona un evento");
      return false;
    }
    if (!formData.id_area) {
      toast.error("Selecciona un área");
      return false;
    }
    if (formData.cantidad_personas < 1) {
      toast.error("Mínimo 1 persona");
      return false;
    }

    const telefono = formData.observacion?.trim() || "";
    if (!telefono) {
      toast.error("El número de teléfono es obligatorio");
      return false;
    }
    if (!/^[0-9]{9}$/.test(telefono)) {
      toast.error("Ingresa un número de teléfono válido (9 dígitos)");
      return false;
    }

    if (areaDisponible === false) {
      toast.error("El área no está disponible para este evento");
      return false;
    }
    if (!idUsuario) {
      toast.error("No se pudo identificar al usuario");
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const payload = {
      ...formData,
      id_cliente: formData.id_cliente === 0 ? 1 : formData.id_cliente,
      id_usuario: idUsuario,
    };
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Select
        label="Cliente"
        name="id_cliente"
        options={clientesConOpcionEspecial}
        value={String(formData.id_cliente)}
        onChange={handleChange}
        required
      />
      <Select
        label="Evento"
        name="id_evento"
        options={eventos}
        value={String(formData.id_evento)}
        onChange={handleChange}
        required
      />
      <div>
        <Select
          label="Área"
          name="id_area"
          options={areas}
          value={String(formData.id_area)}
          onChange={handleChange}
          onBlur={handleBlur}
          required
        />
        {verificando && <Spinner size="sm" className="mt-1" />}
        {areaDisponible === true && (
          <span className="text-success text-xs"> Disponible</span>
        )}
        {areaDisponible === false && (
          <span className="text-error text-xs">
            {" "}
            No disponible para este evento
          </span>
        )}
      </div>
      <Input
        label="Cantidad de personas"
        type="number"
        name="cantidad_personas"
        min="1"
        value={formData.cantidad_personas}
        onChange={handleChange}
        required
      />
      <Input
        label="Número de teléfono"
        name="observacion"
        type="tel"
        value={formData.observacion}
        onChange={handleChange}
        placeholder="Ej: 987654321"
        maxLength={9}
        required
      />
      <div className="flex justify-end gap-2 pt-4">
        <Button variant="ghost" onClick={onCancel} type="button">
          Cancelar
        </Button>
        <Button
          type="submit"
          loading={isLoading}
          disabled={areaDisponible === false || verificando}
        >
          Crear reserva
        </Button>
      </div>
    </form>
  );
};
