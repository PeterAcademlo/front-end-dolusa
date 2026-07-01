interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
}

export const Modal = ({
  open,

  title,
  children,
  size = "md",
}: ModalProps) => {
  const sizes = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
  };

  if (!open) return null;

  return (
    <dialog open={open} className="modal modal-open">
      <div className={`modal-box rounded-2xl ${sizes[size]}`}>
        <h3 className="font-bold text-lg mb-4">{title}</h3>
        <div className="py-4">{children}</div>
        
      </div>
    </dialog>
  );
};
