import { j as jsxRuntimeExports, c as cn } from "./index-BUwMmFMU.js";
const variantStyles = {
  available: "bg-green-100 text-green-700 border-green-200",
  booked: "bg-red-100 text-red-700 border-red-200",
  pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
  confirmed: "bg-blue-100 text-blue-700 border-blue-200",
  cancelled: "bg-muted text-muted-foreground border-border",
  paid: "bg-green-100 text-green-700 border-green-200",
  single: "bg-primary/10 text-primary border-primary/20",
  double: "bg-primary/10 text-primary border-primary/20",
  deluxe: "bg-accent/10 text-accent border-accent/20",
  suite: "bg-accent/10 text-accent border-accent/20",
  default: "bg-muted text-muted-foreground border-border"
};
const defaultLabels = {
  available: "Available",
  booked: "Booked",
  pending: "Pending",
  confirmed: "Confirmed",
  cancelled: "Cancelled",
  paid: "Paid",
  single: "Single",
  double: "Double",
  deluxe: "Deluxe",
  suite: "Suite",
  default: "—"
};
function StatusBadge({ variant, label, className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        variantStyles[variant],
        className
      ),
      children: label ?? defaultLabels[variant]
    }
  );
}
function AvailabilityBadge({ isAvailable }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: isAvailable ? "available" : "booked" });
}
function BookingStatusBadge({ status }) {
  const variantMap = {
    Pending: "pending",
    Confirmed: "confirmed",
    Cancelled: "cancelled",
    Paid: "paid"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: variantMap[status] ?? "default", label: status });
}
function RoomTypeBadge({ roomType }) {
  const variantMap = {
    Single: "single",
    Double: "double",
    Deluxe: "deluxe",
    Suite: "suite"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: variantMap[roomType] ?? "default", label: roomType });
}
export {
  AvailabilityBadge as A,
  BookingStatusBadge as B,
  RoomTypeBadge as R
};
