import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeClasses = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-2xl",
};

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = "md",
  className,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      if (!dialog.open) dialog.showModal();
    } else {
      if (dialog.open) dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={title ? "modal-title" : undefined}
      className="fixed m-0 p-0 inset-0 w-full h-full bg-transparent backdrop:bg-foreground/30 backdrop:backdrop-blur-sm"
      style={{ maxWidth: "100%", maxHeight: "100%" }}
    >
      <div className="flex items-center justify-center w-full h-full p-4">
        <div
          className={cn(
            "relative w-full bg-card rounded-xl shadow-elevated-hover border border-border animate-slide-up",
            sizeClasses[size],
            className,
          )}
        >
          {title && (
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h2
                id="modal-title"
                className="font-display text-lg font-semibold text-foreground"
              >
                {title}
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={onClose}
                className="text-muted-foreground hover:text-foreground transition-colors rounded-md p-1 hover:bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          )}
          {!title && (
            <button
              type="button"
              aria-label="Close modal"
              onClick={onClose}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors rounded-md p-1 hover:bg-muted z-10"
            >
              <X className="h-5 w-5" />
            </button>
          )}
          <div className="p-6">{children}</div>
        </div>
      </div>
    </dialog>
  );
}
