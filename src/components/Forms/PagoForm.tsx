import { useState } from "react";
import { Input, Select, Button } from "@/components/common";
import { toast } from "sonner";

interface PagoFormData {
  id_reserva: number;
  id_metodo: number;
  monto: number;
}

interface PagoFormProps {
  initialData?: PagoFormData;
  onSubmit: (data: PagoFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
  reservas: { value: string; label: string; telefono?: string }[];
  metodos: { value: string; label: string }[];
}

export const PagoForm = ({
  initialData,
  onSubmit,
  onCancel,
  isLoading,
  reservas,
  metodos,
}: PagoFormProps) => {
  // Inicializar el estado directamente con initialData o valores por defecto
  const [formData, setFormData] = useState<PagoFormData>(() => ({
    id_reserva: initialData?.id_reserva || 0,
    id_metodo: initialData?.id_metodo || 0,
    monto: initialData?.monto || 0,
  }));

  // Limpiar los labels de las reservas (solo el nombre del evento)
  const reservasClean = reservas.map((r) => ({
    ...r,
    label: r.label.replace(/^#\d+\s*-\s*/, ""),
  }));

  // Calcular la reserva seleccionada directamente (sin useEffect)
  const selectedReserva = formData.id_reserva
    ? reservasClean.find((r) => parseInt(r.value) === formData.id_reserva)
    : null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let parsed: any = value;

    if (name === "id_reserva" || name === "id_metodo") {
      parsed = parseInt(value, 10);
    } else if (name === "monto") {
      parsed = parseFloat(value);
    }
    setFormData({ ...formData, [name]: parsed });
  };

  const validateForm = () => {
    if (!formData.id_reserva) {
      toast.error("Selecciona una reserva");
      return false;
    }
    if (!formData.id_metodo) {
      toast.error("Selecciona un método de pago");
      return false;
    }
    if (formData.monto <= 0) {
      toast.error("El monto debe ser mayor a 0");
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
      <Select
        label="Reserva"
        name="id_reserva"
        options={reservasClean}
        value={String(formData.id_reserva)}
        onChange={handleChange}
        required
      />

      {/* Campo informativo del teléfono - calculado directamente */}
      {selectedReserva && formData.id_reserva !== 0 && (
        <div className="bg-base-200 p-3 rounded-lg">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium opacity-70">📱 Teléfono:</span>
            <span className="text-sm font-bold text-primary">
              {selectedReserva.telefono || "No registrado"}
            </span>
          </div>
          <div className="flex justify-between items-center mt-1">
            <span className="text-sm font-medium opacity-70">📋 Reserva:</span>
            <span className="text-sm">{selectedReserva.label}</span>
          </div>
        </div>
      )}

      <Select
        label="Método de pago"
        name="id_metodo"
        options={metodos}
        value={String(formData.id_metodo)}
        onChange={handleChange}
        required
      />
      <Input
        label="Monto"
        type="number"
        name="monto"
        value={formData.monto}
        onChange={handleChange}
        min="0.01"
        step="0.01"
        required
      />
      <div className="flex justify-end gap-2 pt-4">
        <Button variant="ghost" onClick={onCancel} type="button">
          Cancelar
        </Button>
        <Button type="submit" loading={isLoading}>
          Registrar pago
        </Button>
      </div>
    </form>
  );
};
