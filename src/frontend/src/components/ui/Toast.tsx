import { cn } from "@/lib/utils";
import { AlertCircle, AlertTriangle, CheckCircle, Info, X } from "lucide-react";
import {
  type Toast,
  type ToastType,
  useToast,
} from "../../context/ToastContext";

const toastStyles: Record<ToastType, string> = {
  success: "bg-card border-l-4 border-l-green-500 text-foreground",
  error: "bg-card border-l-4 border-l-destructive text-foreground",
  warning: "bg-card border-l-4 border-l-yellow-500 text-foreground",
  info: "bg-card border-l-4 border-l-primary text-foreground",
};

const toastIcons: Record<ToastType, typeof CheckCircle> = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

const iconColors: Record<ToastType, string> = {
  success: "text-green-500",
  error: "text-destructive",
  warning: "text-yellow-500",
  info: "text-primary",
};

function ToastItem({ toast }: { toast: Toast }) {
  const { removeToast } = useToast();
  const Icon = toastIcons[toast.type];

  return (
    <div
      role="alert"
      data-ocid="toast-item"
      className={cn(
        "flex items-start gap-3 rounded-lg shadow-elevated p-4 min-w-[300px] max-w-sm animate-slide-up",
        toastStyles[toast.type],
      )}
    >
      <Icon
        className={cn("h-5 w-5 flex-shrink-0 mt-0.5", iconColors[toast.type])}
      />
      <p className="flex-1 text-sm leading-snug">{toast.message}</p>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={() => removeToast(toast.id)}
        className="text-muted-foreground hover:text-foreground transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export function ToastContainer() {
  const { toasts } = useToast();
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-3"
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>
  );
}
