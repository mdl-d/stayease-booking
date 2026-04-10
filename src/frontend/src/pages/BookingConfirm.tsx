import { Link, useSearch } from "@tanstack/react-router";
import { CheckCircle, Clock, Home, Info, Printer } from "lucide-react";
import { Layout } from "../components/Layout";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { Spinner } from "../components/ui/Spinner";
import { useMyBookings } from "../hooks/useBookings";
import { useRoomById } from "../hooks/useRooms";

function ConfirmationContent() {
  const search = useSearch({ strict: false }) as { bookingId?: string };
  const bookingId = search.bookingId ?? "";
  const { data: bookings, isLoading: bookingsLoading } = useMyBookings();
  const booking = bookings?.find((b) => b.id === bookingId);
  const { data: room, isLoading: roomLoading } = useRoomById(booking?.roomId);

  if (bookingsLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!booking) {
    return (
      <div
        className="text-center py-20 max-w-md mx-auto"
        data-ocid="confirmation-not-found"
      >
        <p className="text-muted-foreground mb-4">
          Booking not found. It may still be processing.
        </p>
        <Link
          to="/dashboard"
          className="btn-primary px-6 py-3 text-base font-semibold"
        >
          View My Bookings
        </Link>
      </div>
    );
  }

  const checkInDate = new Date(
    Number(booking.checkIn) / 1_000_000,
  ).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const checkOutDate = new Date(
    Number(booking.checkOut) / 1_000_000,
  ).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const nights = Math.ceil(
    (Number(booking.checkOut) - Number(booking.checkIn)) /
      (1_000_000 * 1000 * 60 * 60 * 24),
  );

  // Format confirmation number as STAY-XXXXXXXX
  const confirmationNumber = booking.confirmationNumber
    ? `STAY-${booking.confirmationNumber
        .replace(/^STAY-/i, "")
        .toUpperCase()
        .slice(0, 8)
        .padEnd(8, "0")}`
    : `STAY-${bookingId.slice(0, 8).toUpperCase()}`;

  return (
    <div className="max-w-2xl mx-auto" data-ocid="booking-confirmation">
      {/* Success Header */}
      <div className="text-center py-10 px-6 bg-card border border-border rounded-2xl shadow-subtle mb-6">
        <div className="relative inline-flex mb-5">
          <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle
              className="h-10 w-10 text-green-600"
              strokeWidth={1.5}
            />
          </div>
        </div>

        <h1 className="font-display text-3xl font-bold text-foreground mb-1">
          Booking Confirmed!
        </h1>
        <p className="text-muted-foreground mb-3">
          Your reservation has been successfully created.
        </p>

        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-5 py-2.5 rounded-full font-mono font-semibold text-base border border-primary/20">
          <span className="text-xs font-sans font-medium text-muted-foreground mr-1">
            Confirmation #
          </span>
          {confirmationNumber}
        </div>
      </div>

      {/* Booking Details */}
      <div
        className="bg-card border border-border rounded-xl shadow-subtle overflow-hidden mb-6"
        data-ocid="confirmation-details"
      >
        <div className="px-6 py-4 border-b border-border bg-muted/30">
          <h2 className="font-semibold text-foreground">Booking Details</h2>
        </div>
        <div className="divide-y divide-border">
          {[
            {
              label: "Confirmation Number",
              value: confirmationNumber,
              highlight: true,
            },
            {
              label: "Room",
              value: roomLoading
                ? "Loading..."
                : (room?.name ?? booking.roomId),
            },
            { label: "Check-in", value: checkInDate },
            { label: "Check-out", value: checkOutDate },
            {
              label: "Duration",
              value: `${nights} night${nights !== 1 ? "s" : ""}`,
            },
            {
              label: "Guests",
              value: `${Number(booking.guestCount)} guest${Number(booking.guestCount) !== 1 ? "s" : ""}`,
            },
          ].map(({ label, value, highlight }) => (
            <div
              key={label}
              className="flex justify-between items-start px-6 py-4"
            >
              <span className="text-muted-foreground text-sm">{label}</span>
              <span
                className={`font-medium text-sm text-right max-w-xs ${highlight ? "text-primary font-mono" : "text-foreground"}`}
              >
                {value}
              </span>
            </div>
          ))}
          <div className="flex justify-between items-center px-6 py-4 bg-muted/20">
            <span className="font-semibold text-foreground">Total Paid</span>
            <span className="font-bold text-primary text-xl">
              ${booking.totalPrice.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Important Info */}
      <div
        className="bg-card border border-border rounded-xl shadow-subtle overflow-hidden mb-8"
        data-ocid="confirmation-info"
      >
        <div className="px-6 py-4 border-b border-border bg-muted/30 flex items-center gap-2">
          <Info className="h-4 w-4 text-primary" />
          <h2 className="font-semibold text-foreground text-sm">
            Important Information
          </h2>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex gap-3">
            <Clock className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Check-in & Check-out Times
              </p>
              <p className="text-sm text-muted-foreground mt-0.5">
                Check-in from <strong>2:00 PM</strong> · Check-out by{" "}
                <strong>11:00 AM</strong>
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Info className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Cancellation Policy
              </p>
              <p className="text-sm text-muted-foreground mt-0.5">
                Free cancellation up to 24 hours before check-in. You can cancel
                from your dashboard.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Printer className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <p className="text-sm text-muted-foreground">
              A confirmation has been saved to your account. You can view or
              cancel your booking at any time from your dashboard.
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          to="/dashboard"
          className="btn-accent flex-1 py-3 text-base font-semibold text-center"
          data-ocid="confirmation-view-bookings"
        >
          View My Bookings
        </Link>
        <Link
          to="/rooms"
          className="flex-1 py-3 text-base font-semibold text-center border border-border rounded-md text-foreground hover:bg-muted/50 transition-smooth flex items-center justify-center gap-2"
          data-ocid="confirmation-browse-rooms"
        >
          <Home className="h-4 w-4" /> Browse More Rooms
        </Link>
      </div>
    </div>
  );
}

export default function BookingConfirmPage() {
  return (
    <Layout>
      <ProtectedRoute>
        <ConfirmationContent />
      </ProtectedRoute>
    </Layout>
  );
}
