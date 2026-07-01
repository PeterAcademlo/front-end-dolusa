import { Modal, Badge, Button, Spinner } from "@/components/common";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface DetallePagoModalProps {
  open: boolean;
  onClose: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pagoDetalle: any;
  isLoading: boolean;
  onGenerarPDF: () => void;
  generandoPDF: boolean;
}

export const DetallePagoModal = ({
  open,
  onClose,
  pagoDetalle,
  isLoading,
  onGenerarPDF,
  generandoPDF,
}: DetallePagoModalProps) => {
  // Ya no necesitamos buscar en varios campos, ahora viene directamente
  const fecha = pagoDetalle?.fechaPago || null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Detalle del pago"
      size="sm"
    >
      <button
        className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 text-2xl font-light hover:bg-base-200 z-10"
        onClick={onClose}
        aria-label="Cerrar"
      >
        ✕
      </button>

      {isLoading ? (
        <div className="flex justify-center py-6">
          <Spinner size="lg" />
        </div>
      ) : pagoDetalle ? (
        <div className="space-y-3 text-sm">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs opacity-50">Comprobante</p>
              <p className="font-semibold">
                {pagoDetalle.comprobante || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-xs opacity-50">Monto</p>
              <p className="font-semibold">
                S/ {pagoDetalle.monto?.toFixed(2) ?? "0.00"}
              </p>
            </div>
            <div>
              <p className="text-xs opacity-50">Método</p>
              <p className="font-semibold">
                {pagoDetalle.metodo?.nombre || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-xs opacity-50">Estado</p>
              <Badge
                variant={
                  pagoDetalle.estadoPago === "completado"
                    ? "success"
                    : "warning"
                }
              >
                {pagoDetalle.estadoPago || "pendiente"}
              </Badge>
            </div>
            <div>
              <p className="text-xs opacity-50">Fecha</p>
              <p className="font-semibold">
                {fecha
                  ? format(new Date(fecha), "dd/MM/yyyy HH:mm", {
                      locale: es,
                    })
                  : "Sin fecha"}
              </p>
            </div>
            <div>
              <p className="text-xs opacity-50">Reserva</p>
              <p className="font-semibold">
                #{pagoDetalle.reserva?.idReserva || "—"}
              </p>
            </div>
          </div>
          <div>
            <p className="text-xs opacity-50">Cliente</p>
            <p className="font-semibold">
              {pagoDetalle.reserva?.cliente?.nombre || "—"}{" "}
              {pagoDetalle.reserva?.cliente?.apellido || ""}
            </p>
          </div>
          <div className="flex justify-end pt-3 border-t">
            <Button
              variant="primary"
              onClick={onGenerarPDF}
              loading={generandoPDF}
              disabled={!pagoDetalle}
              size="sm"
            >
              <i className="bx bx-file-pdf mr-1"></i>
              Descargar comprobante
            </Button>
          </div>
        </div>
      ) : (
        <div className="text-center opacity-50 py-6">
          No se encontró pago para esta reserva
        </div>
      )}
    </Modal>
  );
};
