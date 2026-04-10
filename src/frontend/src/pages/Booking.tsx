import { useNavigate, useSearch } from "@tanstack/react-router";
import { CalendarDays, Check, CreditCard, Lock, Users } from "lucide-react";
import { useState } from "react";
import { Layout } from "../components/Layout";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { Spinner } from "../components/ui/Spinner";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import {
  useCheckAvailability,
  useCreateBooking,
  useSimulatePayment,
} from "../hooks/useBookings";
import { useAllRooms, useRoomById } from "../hooks/useRooms";
import type { Room } from "../types";

type Step = 1 | 2 | 3;

const STEPS = [
  { id: 1, label: "Select Dates" },
  { id: 2, label: "Review" },
  { id: 3, label: "Payment" },
];

function StepIndicator({ current }: { current: Step }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-8">
      {STEPS.map((step, idx) => (
        <div key={step.id} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={`h-9 w-9 rounded-full flex items-center justify-center text-sm font-semibold transition-smooth ${
                current > step.id
                  ? "bg-primary text-primary-foreground"
                  : current === step.id
                    ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {current > step.id ? <Check className="h-4 w-4" /> : step.id}
            </div>
            <span
              className={`text-xs mt-1.5 font-medium ${
                current >= step.id ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {step.label}
            </span>
          </div>
          {idx < STEPS.length - 1 && (
            <div
              className={`h-0.5 w-16 mx-1 mb-5 transition-smooth ${
                current > idx + 1 ? "bg-primary" : "bg-border"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function RoomCard({ room }: { room: Room }) {
  return (
    <div className="bg-card border border-border rounded-xl p-5 mb-6 shadow-subtle flex gap-4 items-start">
      {room.imageUrls[0] && (
        <img
          src={room.imageUrls[0]}
          alt={room.name}
          className="w-24 h-20 rounded-lg object-cover flex-shrink-0"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "/assets/images/placeholder.svg";
          }}
        />
      )}
      <div className="min-w-0">
        <h2 className="font-display font-semibold text-foreground text-lg leading-tight">
          {room.name}
        </h2>
        <p className="text-sm text-muted-foreground capitalize">
          {room.roomType}
        </p>
        <p className="text-primary font-bold mt-1 text-lg">
          ${room.pricePerNight}
          <span className="text-sm font-normal text-muted-foreground">
            {" "}
            / night
          </span>
        </p>
      </div>
    </div>
  );
}

function BookingForm() {
  const search = useSearch({ strict: false }) as { roomId?: string };
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { currentUser } = useAuth();

  const urlRoomId = search.roomId ?? "";
  const { data: urlRoom, isLoading: roomLoading } = useRoomById(
    urlRoomId || undefined,
  );
  const { data: allRooms } = useAllRooms();

  const [selectedRoomId, setSelectedRoomId] = useState(urlRoomId);
  const { data: selectedRoom } = useRoomById(
    selectedRoomId && selectedRoomId !== urlRoomId ? selectedRoomId : undefined,
  );
  const room: Room | null | undefined = urlRoomId ? urlRoom : selectedRoom;

  const [step, setStep] = useState<Step>(1);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guestCount, setGuestCount] = useState(1);
  const [dateError, setDateError] = useState("");
  const [availabilityChecked, setAvailabilityChecked] = useState(false);
  const [createdBookingId, setCreatedBookingId] = useState("");

  // Payment fields
  const [cardHolder, setCardHolder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const checkInTs = checkIn
    ? BigInt(new Date(checkIn).getTime()) * BigInt(1_000_000)
    : null;
  const checkOutTs = checkOut
    ? BigInt(new Date(checkOut).getTime()) * BigInt(1_000_000)
    : null;

  const nights =
    checkIn && checkOut
      ? Math.max(
          0,
          Math.ceil(
            (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
              (1000 * 60 * 60 * 24),
          ),
        )
      : 0;
  const total = room ? nights * room.pricePerNight : 0;

  const { data: isAvailable, isFetching: checkingAvailability } =
    useCheckAvailability(
      availabilityChecked ? (room?.id ?? undefined) : undefined,
      availabilityChecked ? checkInTs : null,
      availabilityChecked ? checkOutTs : null,
    );
  const createBooking = useCreateBooking();
  const simulatePayment = useSimulatePayment();

  const today = new Date().toISOString().split("T")[0];

  const validateDates = () => {
    if (!checkIn) {
      setDateError("Please select a check-in date.");
      return false;
    }
    if (!checkOut) {
      setDateError("Please select a check-out date.");
      return false;
    }
    if (checkIn < today) {
      setDateError("Check-in must be today or a future date.");
      return false;
    }
    if (checkOut <= checkIn) {
      setDateError("Check-out must be after check-in.");
      return false;
    }
    if (!room) {
      setDateError("Please select a room.");
      return false;
    }
    setDateError("");
    return true;
  };

  const handleCheckAvailability = () => {
    if (!validateDates()) return;
    setAvailabilityChecked(true);
  };

  const handleProceedToReview = () => {
    if (!availabilityChecked) {
      setDateError("Please check availability first.");
      return;
    }
    if (isAvailable === false) {
      setDateError("This room is not available for the selected dates.");
      return;
    }
    setStep(2);
  };

  const handleProceedToPayment = async () => {
    if (!room) return;
    try {
      const booking = await createBooking.mutateAsync({
        roomId: room.id,
        checkIn: checkInTs!,
        checkOut: checkOutTs!,
        guestCount: BigInt(guestCount),
      });
      setCreatedBookingId(booking.id);
      setStep(3);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Could not create booking",
        "error",
      );
    }
  };

  const formatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await simulatePayment.mutateAsync({
        bookingId: createdBookingId,
        cardNumber: cardNumber.replace(/\s/g, ""),
        cardExpiry,
      });
      showToast("Payment successful! Booking confirmed.", "success");
      navigate({
        to: "/booking/confirm",
        search: { bookingId: createdBookingId },
      });
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Payment failed", "error");
    }
  };

  if (!currentUser) {
    return (
      <div
        className="max-w-md mx-auto text-center py-16"
        data-ocid="booking-login-required"
      >
        <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
          <Lock className="h-8 w-8 text-primary" />
        </div>
        <h2 className="font-display text-2xl font-bold text-foreground mb-2">
          Login Required
        </h2>
        <p className="text-muted-foreground mb-6">
          Please log in to complete your booking and manage your reservations.
        </p>
        <button
          type="button"
          className="btn-primary px-8 py-3 text-base font-semibold"
          onClick={() => navigate({ to: "/login" })}
          data-ocid="booking-login-btn"
        >
          Login to Continue
        </button>
      </div>
    );
  }

  if (roomLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-2">
        <h1 className="font-display text-3xl font-bold text-foreground">
          Book Your Stay
        </h1>
        <p className="text-muted-foreground mt-1">
          Complete the steps below to secure your reservation.
        </p>
      </div>

      <div className="mt-6">
        <StepIndicator current={step} />
      </div>

      {/* Room selector if no roomId in URL */}
      {!urlRoomId && (
        <div className="bg-card border border-border rounded-xl p-5 mb-6 shadow-subtle">
          <label
            htmlFor="room-select"
            className="block text-sm font-medium text-foreground mb-1.5"
          >
            Select a Room
          </label>
          <select
            id="room-select"
            value={selectedRoomId}
            onChange={(e) => {
              setSelectedRoomId(e.target.value);
              setAvailabilityChecked(false);
            }}
            className="input-field w-full"
            data-ocid="booking-room-select"
          >
            <option value="">-- Choose a room --</option>
            {allRooms?.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name} — ${r.pricePerNight}/night
              </option>
            ))}
          </select>
        </div>
      )}

      {room && <RoomCard room={room} />}

      {/* Step 1: Dates & Guests */}
      {step === 1 && (
        <div
          className="bg-card border border-border rounded-xl p-6 shadow-subtle space-y-5"
          data-ocid="booking-step-1"
        >
          <h3 className="font-semibold text-foreground text-base flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-primary" /> Select Dates &
            Guests
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="check-in"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Check-in Date
              </label>
              <input
                id="check-in"
                type="date"
                required
                min={today}
                value={checkIn}
                onChange={(e) => {
                  setCheckIn(e.target.value);
                  setAvailabilityChecked(false);
                  setDateError("");
                }}
                data-ocid="booking-checkin"
                className="input-field w-full"
              />
            </div>
            <div>
              <label
                htmlFor="check-out"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Check-out Date
              </label>
              <input
                id="check-out"
                type="date"
                required
                min={checkIn || today}
                value={checkOut}
                onChange={(e) => {
                  setCheckOut(e.target.value);
                  setAvailabilityChecked(false);
                  setDateError("");
                }}
                data-ocid="booking-checkout"
                className="input-field w-full"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="guests"
              className="block text-sm font-medium text-foreground mb-1.5"
            >
              <Users className="inline h-4 w-4 mr-1" /> Number of Guests
            </label>
            <input
              id="guests"
              type="number"
              min={1}
              max={room ? Number(room.capacity) : 10}
              required
              value={guestCount}
              onChange={(e) => setGuestCount(Number(e.target.value))}
              data-ocid="booking-guests"
              className="input-field w-48"
            />
            {room && (
              <p className="text-xs text-muted-foreground mt-1">
                Maximum {Number(room.capacity)} guests
              </p>
            )}
          </div>

          {dateError && (
            <p
              className="text-destructive text-sm font-medium bg-destructive/10 px-3 py-2 rounded-md"
              data-ocid="booking-date-error"
            >
              {dateError}
            </p>
          )}

          {/* Availability check button */}
          <button
            type="button"
            onClick={handleCheckAvailability}
            disabled={!checkIn || !checkOut || !room || checkingAvailability}
            data-ocid="booking-check-availability"
            className="btn-primary px-5 py-2.5 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {checkingAvailability ? (
              <>
                <Spinner size="sm" /> Checking…
              </>
            ) : (
              "Check Availability"
            )}
          </button>

          {availabilityChecked && !checkingAvailability && (
            <div
              className={`flex items-center gap-2 text-sm font-medium px-4 py-3 rounded-lg ${
                isAvailable
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : "bg-destructive/10 text-destructive border border-destructive/20"
              }`}
              data-ocid="booking-availability-result"
            >
              {isAvailable ? (
                <>
                  <Check className="h-4 w-4" /> Room is available for your
                  selected dates!
                </>
              ) : (
                "This room is not available for the selected dates. Please choose different dates."
              )}
            </div>
          )}

          {nights > 0 && room && (
            <div className="bg-muted/40 rounded-lg p-4 border border-border space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  ${room.pricePerNight} × {nights} night
                  {nights !== 1 ? "s" : ""}
                </span>
                <span className="font-medium text-foreground">
                  ${total.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between font-semibold text-foreground border-t border-border pt-2">
                <span>Estimated Total</span>
                <span className="text-primary text-lg">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleProceedToReview}
            disabled={
              !availabilityChecked ||
              isAvailable === false ||
              nights <= 0 ||
              !room
            }
            data-ocid="booking-next-step"
            className="btn-accent w-full py-3 text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue to Review →
          </button>
        </div>
      )}

      {/* Step 2: Review */}
      {step === 2 && room && (
        <div
          className="bg-card border border-border rounded-xl p-6 shadow-subtle space-y-5"
          data-ocid="booking-step-2"
        >
          <h3 className="font-semibold text-foreground text-base">
            Booking Summary
          </h3>

          <div className="space-y-3 divide-y divide-border">
            {[
              { label: "Room", value: room.name },
              { label: "Room Type", value: room.roomType },
              {
                label: "Check-in",
                value: new Date(checkIn).toLocaleDateString("en-US", {
                  weekday: "short",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                }),
              },
              {
                label: "Check-out",
                value: new Date(checkOut).toLocaleDateString("en-US", {
                  weekday: "short",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                }),
              },
              {
                label: "Duration",
                value: `${nights} night${nights !== 1 ? "s" : ""}`,
              },
              {
                label: "Guests",
                value: `${guestCount} guest${guestCount !== 1 ? "s" : ""}`,
              },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="flex justify-between py-2.5 first:pt-0"
              >
                <span className="text-muted-foreground text-sm">{label}</span>
                <span className="font-medium text-foreground text-sm capitalize">
                  {value}
                </span>
              </div>
            ))}
            <div className="flex justify-between py-3 font-bold text-base">
              <span className="text-foreground">Total</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-5 py-3 border border-border rounded-md text-sm font-medium text-foreground hover:bg-muted/50 transition-smooth"
              data-ocid="booking-back-step1"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={handleProceedToPayment}
              disabled={createBooking.isPending}
              data-ocid="booking-proceed-payment"
              className="btn-accent flex-1 py-3 text-base font-semibold disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {createBooking.isPending ? (
                <>
                  <Spinner size="sm" /> Processing…
                </>
              ) : (
                "Proceed to Payment →"
              )}
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Payment */}
      {step === 3 && (
        <form
          onSubmit={handlePayment}
          className="bg-card border border-border rounded-xl p-6 shadow-subtle space-y-5"
          data-ocid="booking-step-3"
        >
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <CreditCard className="h-5 w-5 text-primary" />
            <span>Payment Details</span>
            <span className="ml-auto text-xs text-muted-foreground font-normal flex items-center gap-1">
              <Lock className="h-3.5 w-3.5" /> Simulation Only
            </span>
          </div>

          <div>
            <label
              htmlFor="card-holder"
              className="block text-sm font-medium text-foreground mb-1.5"
            >
              Cardholder Name
            </label>
            <input
              id="card-holder"
              type="text"
              required
              placeholder="Jane Smith"
              value={cardHolder}
              onChange={(e) => setCardHolder(e.target.value)}
              data-ocid="payment-card-holder"
              className="input-field w-full"
            />
          </div>

          <div>
            <label
              htmlFor="card-number"
              className="block text-sm font-medium text-foreground mb-1.5"
            >
              Card Number
            </label>
            <input
              id="card-number"
              type="text"
              required
              placeholder="4242 4242 4242 4242"
              value={cardNumber}
              maxLength={19}
              onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
              data-ocid="payment-card-number"
              className="input-field w-full font-mono tracking-widest"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="card-expiry"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Expiry (MM/YY)
              </label>
              <input
                id="card-expiry"
                type="text"
                required
                placeholder="09/26"
                value={cardExpiry}
                maxLength={5}
                onChange={(e) => setCardExpiry(e.target.value)}
                data-ocid="payment-card-expiry"
                className="input-field w-full"
              />
            </div>
            <div>
              <label
                htmlFor="card-cvc"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                CVC
              </label>
              <input
                id="card-cvc"
                type="text"
                required
                placeholder="123"
                value={cardCvc}
                maxLength={4}
                onChange={(e) => setCardCvc(e.target.value)}
                data-ocid="payment-card-cvc"
                className="input-field w-full"
              />
            </div>
          </div>

          <div className="bg-muted/40 rounded-lg p-4 border border-border flex justify-between items-center">
            <span className="text-sm font-medium text-muted-foreground">
              Amount to Pay
            </span>
            <span className="text-primary font-bold text-xl">
              ${total.toFixed(2)}
            </span>
          </div>

          <p className="text-xs text-muted-foreground text-center">
            This is a simulated payment. No real charges will be made.
          </p>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-5 py-3 border border-border rounded-md text-sm font-medium text-foreground hover:bg-muted/50 transition-smooth"
              data-ocid="booking-back-step2"
            >
              ← Back
            </button>
            <button
              type="submit"
              disabled={simulatePayment.isPending}
              data-ocid="payment-submit"
              className="btn-accent flex-1 py-3 text-base font-semibold disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {simulatePayment.isPending ? (
                <>
                  <Spinner size="sm" /> Processing Payment…
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" /> Pay ${total.toFixed(2)} Securely
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default function BookingPage() {
  return (
    <Layout>
      <ProtectedRoute>
        <BookingForm />
      </ProtectedRoute>
    </Layout>
  );
}
