import { cn } from "@/lib/utils";
import type { BookingStatus, RoomType } from "../../types";

type BadgeVariant =
  | "available"
  | "booked"
  | "pending"
  | "confirmed"
  | "cancelled"
  | "paid"
  | "single"
  | "double"
  | "deluxe"
  | "suite"
  | "default";

interface StatusBadgeProps {
  variant: BadgeVariant;
  label?: string;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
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
  default: "bg-muted text-muted-foreground border-border",
};

const defaultLabels: Record<BadgeVariant, string> = {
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
  default: "—",
};

export function StatusBadge({ variant, label, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        variantStyles[variant],
        className,
      )}
    >
      {label ?? defaultLabels[variant]}
    </span>
  );
}

export function AvailabilityBadge({ isAvailable }: { isAvailable: boolean }) {
  return <StatusBadge variant={isAvailable ? "available" : "booked"} />;
}

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  const variantMap: Record<string, BadgeVariant> = {
    Pending: "pending",
    Confirmed: "confirmed",
    Cancelled: "cancelled",
    Paid: "paid",
  };
  return (
    <StatusBadge variant={variantMap[status] ?? "default"} label={status} />
  );
}

export function RoomTypeBadge({ roomType }: { roomType: RoomType }) {
  const variantMap: Record<string, BadgeVariant> = {
    Single: "single",
    Double: "double",
    Deluxe: "deluxe",
    Suite: "suite",
  };
  return (
    <StatusBadge variant={variantMap[roomType] ?? "default"} label={roomType} />
  );
}
