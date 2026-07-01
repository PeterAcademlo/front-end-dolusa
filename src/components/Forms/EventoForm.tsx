import { useState } from "react";
import { Input, Select, Button } from "@/components/common";
import { toast } from "sonner";

interface EventoFormData {
  nombre: string;
  fecha: string;
  hora_inicio: string;
  hora_fin: string;
  descripcion: string;
  estado: string;
}

interface EventoFormProps {
  initialData?: EventoFormData;
  onSubmit: (data: EventoFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

const estados = [
  { value: "programado", label: "Programado" },
  { value: "activo", label: "Activo" },
  { value: "finalizado", label: "Finalizado" },
  { value: "cancelado", label: "Cancelado" },
];

const timeToMinutes = (time: string): number => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const getTodayDate = (): string => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const EventoForm = ({
  initialData,
  onSubmit,
  onCancel,
  isLoading,
}: EventoFormProps) => {
  // Inicializar con initialData o valores por defecto
  const [formData, setFormData] = useState<EventoFormData>(() => ({
    nombre: initialData?.nombre || "",
    fecha: initialData?.fecha || getTodayDate(),
    hora_inicio: initialData?.hora_inicio || "",
    hora_fin: initialData?.hora_fin || "",
    descripcion: initialData?.descripcion || "",
    estado: initialData?.estado || "programado",
  }));

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = (): boolean => {
    if (!formData.nombre.trim()) {
      toast.error("El nombre del evento es obligatorio");
      return false;
    }
    if (!formData.fecha) {
      toast.error("La fecha es obligatoria");
      return false;
    }

    const today = getTodayDate();
    if (formData.fecha < today) {
      toast.error("No puedes crear eventos en fechas pasadas");
      return false;
    }

    if (!formData.hora_inicio) {
      toast.error("La hora de inicio es obligatoria");
      return false;
    }
    if (!formData.hora_fin) {
      toast.error("La hora de fin es obligatoria");
      return false;
    }

    const horaInicioMin = timeToMinutes(formData.hora_inicio);
    let horaFinMin = timeToMinutes(formData.hora_fin);

    const horaApertura = 20 * 60;
    const horaCierre = 3 * 60;

    if (horaFinMin < horaInicioMin) {
      horaFinMin += 24 * 60;
    }

    if (horaInicioMin >= horaFinMin) {
      toast.error("La hora de inicio debe ser menor que la hora de fin");
      return false;
    }

    if (horaInicioMin < horaApertura) {
      toast.error(
        "La hora de inicio debe ser a partir de las 8:00 PM (horario de apertura)",
      );
      return false;
    }

    if (horaFinMin > horaCierre + 24 * 60) {
      toast.error(
        "El evento no puede finalizar después de las 3:00 AM (horario de cierre)",
      );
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
        label="Nombre del evento"
        name="nombre"
        value={formData.nombre}
        onChange={handleChange}
        placeholder="Ej: Noche de Cumbia"
        required
      />
      <Input
        label="Fecha"
        type="date"
        name="fecha"
        value={formData.fecha}
        onChange={handleChange}
        min={getTodayDate()}
        required
      />
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Hora inicio (8 PM - 3 AM)"
          type="time"
          name="hora_inicio"
          value={formData.hora_inicio}
          onChange={handleChange}
          required
        />
        <Input
          label="Hora fin (8 PM - 3 AM)"
          type="time"
          name="hora_fin"
          value={formData.hora_fin}
          onChange={handleChange}
          required
        />
      </div>
      <Input
        label="Descripción"
        name="descripcion"
        value={formData.descripcion}
        onChange={handleChange}
        placeholder="Describe el evento"
      />
      <Select
        label="Estado"
        name="estado"
        options={estados}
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
