import { Modal, Button } from "@/components/common";

interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: "primary" | "danger" | "warning";
}

export const ConfirmModal = ({
  open,
  onClose,
  onConfirm,
  title = "Confirmar acción",
  message = "¿Estás seguro de realizar esta acción?",
  confirmText = "Confirmar",
  cancelText = "Cancelar",
  variant = "danger",
}: ConfirmModalProps) => {
  const variantClasses = {
    primary: "btn-primary",
    danger: "btn-error",
    warning: "btn-warning",
  };

  return (
    <Modal open={open} onClose={onClose} title={title} size="sm">
      <div className="py-4">
        <p className="text-center">{message}</p>
      </div>
      <div className="flex justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>
          {cancelText}
        </Button>
        <Button
          variant="primary"
          className={variantClasses[variant]}
          onClick={() => {
            onConfirm();
            onClose();
          }}
        >
          {confirmText}
        </Button>
      </div>
    </Modal>
  );
};
