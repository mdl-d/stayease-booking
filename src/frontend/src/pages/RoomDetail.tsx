import { Link, useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Bath,
  Bed,
  BedDouble,
  Calendar,
  Check,
  Coffee,
  Info,
  Moon,
  Users,
  Wifi,
} from "lucide-react";
import { useState } from "react";
import { Layout } from "../components/Layout";
import { FullPageSpinner } from "../components/ui/Spinner";
import { AvailabilityBadge, RoomTypeBadge } from "../components/ui/StatusBadge";
import { useCheckAvailability } from "../hooks/useBookings";
import { useRoomById } from "../hooks/useRooms";

const HOUSE_RULES = [
  { icon: Moon, text: "Check-in after 2:00 PM" },
  { icon: Calendar, text: "Check-out before 11:00 AM" },
  { icon: Bed, text: "No smoking in rooms or common areas" },
  { icon: Coffee, text: "Complimentary breakfast 7:00–10:30 AM" },
  { icon: Users, text: "Quiet hours 10:00 PM – 8:00 AM" },
  { icon: Bath, text: "Fresh towels and toiletries provided daily" },
  { icon: BedDouble, text: "Extra beds available on request (fee applies)" },
  { icon: Wifi, text: "Complimentary high-speed WiFi throughout" },
];

function ImageGallery({ images, name }: { images: string[]; name: string }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const displayImages =
    images.length > 0 ? images : ["/assets/images/placeholder.svg"];

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div
        className="relative overflow-hidden rounded-xl bg-muted"
        style={{ aspectRatio: "16/9" }}
      >
        <img
          src={displayImages[activeIdx]}
          alt={`${name} - view ${activeIdx + 1}`}
          className="w-full h-full object-cover transition-opacity duration-300"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "/assets/images/placeholder.svg";
          }}
        />
        {displayImages.length > 1 && (
          <div className="absolute bottom-3 right-3 bg-foreground/60 text-background text-xs px-2.5 py-1 rounded-full font-medium">
            {activeIdx + 1} / {displayImages.length}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {displayImages.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {displayImages.map((img, idx) => (
            <button
              key={`gallery-thumb-${img}`}
              type="button"
              data-ocid={`gallery-thumb-${idx}`}
              onClick={() => setActiveIdx(idx)}
              aria-label={`View image ${idx + 1}`}
              className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                activeIdx === idx
                  ? "border-primary shadow-md"
                  : "border-border hover:border-primary/50 opacity-60 hover:opacity-100"
              }`}
            >
              <img
                src={img}
                alt={`${name} thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "/assets/images/placeholder.svg";
                }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function AvailabilityChecker({ roomId }: { roomId: string }) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1");
  const [checked, setChecked] = useState(false);

  const checkInTs = checkIn
    ? BigInt(new Date(checkIn).getTime() * 1_000_000)
    : null;
  const checkOutTs = checkOut
    ? BigInt(new Date(checkOut).getTime() * 1_000_000)
    : null;

  const { data: isAvailable, isLoading } = useCheckAvailability(
    checked ? roomId : undefined,
    checked ? checkInTs : null,
    checked ? checkOutTs : null,
  );

  const nights =
    checkIn && checkOut
      ? Math.max(
          0,
          Math.ceil(
            (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
              86400000,
          ),
        )
      : 0;

  const today = new Date().toISOString().split("T")[0];
  const isValid = checkIn && checkOut && checkOut > checkIn;

  const handleCheck = () => {
    if (isValid) setChecked(true);
  };

  const handleDateChange = () => setChecked(false);

  return (
    <div className="bg-muted/40 rounded-xl p-5 border border-border">
      <h3 className="font-display font-semibold text-foreground text-lg mb-4 flex items-center gap-2">
        <Calendar className="h-5 w-5 text-primary" />
        Check Availability
      </h3>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label
            htmlFor="avail-checkin"
            className="block text-xs font-medium text-muted-foreground mb-1"
          >
            Check-in
          </label>
          <input
            id="avail-checkin"
            data-ocid="availability-checkin"
            type="date"
            value={checkIn}
            min={today}
            onChange={(e) => {
              setCheckIn(e.target.value);
              handleDateChange();
            }}
            className="input-field w-full text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="avail-checkout"
            className="block text-xs font-medium text-muted-foreground mb-1"
          >
            Check-out
          </label>
          <input
            id="avail-checkout"
            data-ocid="availability-checkout"
            type="date"
            value={checkOut}
            min={checkIn || today}
            onChange={(e) => {
              setCheckOut(e.target.value);
              handleDateChange();
            }}
            className="input-field w-full text-sm"
          />
        </div>
      </div>

      <div className="mb-4">
        <label
          htmlFor="avail-guests"
          className="block text-xs font-medium text-muted-foreground mb-1"
        >
          Guests
        </label>
        <select
          id="avail-guests"
          data-ocid="availability-guests"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="input-field w-full text-sm"
        >
          {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n} guest{n > 1 ? "s" : ""}
            </option>
          ))}
        </select>
      </div>

      <button
        data-ocid="availability-check-btn"
        type="button"
        onClick={handleCheck}
        disabled={!isValid || isLoading}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <div className="h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
            Checking...
          </>
        ) : (
          "Check Availability"
        )}
      </button>

      {checked && !isLoading && isAvailable !== undefined && (
        <div
          data-ocid="availability-result"
          className={`mt-3 rounded-lg px-4 py-3 text-sm font-medium flex items-center gap-2 ${
            isAvailable
              ? "bg-green-50 text-green-700 border border-green-200"
              : "bg-red-50 text-red-700 border border-red-200"
          }`}
          aria-live="polite"
        >
          {isAvailable ? (
            <>
              <Check className="h-4 w-4 flex-shrink-0" />
              Available for selected dates!
              {nights > 0 && ` (${nights} night${nights > 1 ? "s" : ""})`}
            </>
          ) : (
            <>
              <Info className="h-4 w-4 flex-shrink-0" />
              Not available for selected dates. Please try different dates.
            </>
          )}
        </div>
      )}
    </div>
  );
}

function BookingSummaryCard({
  pricePerNight,
  roomId,
  isAvailable,
}: {
  pricePerNight: number;
  roomId: string;
  isAvailable: boolean;
}) {
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const nights =
    checkIn && checkOut
      ? Math.max(
          0,
          Math.ceil(
            (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
              86400000,
          ),
        )
      : 0;

  const total = nights * pricePerNight;
  const today = new Date().toISOString().split("T")[0];

  const handleBook = () => {
    const search: Record<string, string> = { roomId };
    if (checkIn) search.checkIn = checkIn;
    if (checkOut) search.checkOut = checkOut;
    navigate({ to: "/booking", search: search as never });
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-md p-5 sticky top-24">
      <div className="mb-4">
        <span className="text-3xl font-display font-bold text-primary">
          ${pricePerNight}
        </span>
        <span className="text-muted-foreground text-sm"> / night</span>
      </div>

      {isAvailable ? (
        <>
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div>
              <label
                htmlFor="booking-checkin-input"
                className="block text-xs text-muted-foreground mb-1"
              >
                Check-in
              </label>
              <input
                id="booking-checkin-input"
                data-ocid="booking-checkin"
                type="date"
                value={checkIn}
                min={today}
                onChange={(e) => setCheckIn(e.target.value)}
                className="input-field w-full text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="booking-checkout-input"
                className="block text-xs text-muted-foreground mb-1"
              >
                Check-out
              </label>
              <input
                id="booking-checkout-input"
                data-ocid="booking-checkout"
                type="date"
                value={checkOut}
                min={checkIn || today}
                onChange={(e) => setCheckOut(e.target.value)}
                className="input-field w-full text-sm"
              />
            </div>
          </div>

          {nights > 0 && (
            <div className="border-t border-border pt-3 mb-4 space-y-1.5 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>
                  ${pricePerNight} × {nights} night{nights > 1 ? "s" : ""}
                </span>
                <span>${(pricePerNight * nights).toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-semibold text-foreground text-base pt-1 border-t border-border">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          )}

          <button
            data-ocid="booking-book-now"
            type="button"
            onClick={handleBook}
            className="btn-accent w-full py-3 text-base font-semibold shadow-sm hover:shadow-md transition-shadow"
          >
            Book Now
          </button>

          <p className="text-xs text-muted-foreground text-center mt-3">
            No payment charged yet — confirm on next step
          </p>
        </>
      ) : (
        <div
          className="w-full py-3 bg-muted text-muted-foreground text-center rounded-md font-medium cursor-not-allowed text-sm"
          aria-disabled="true"
        >
          Currently Unavailable
        </div>
      )}
    </div>
  );
}

export default function RoomDetailPage() {
  const { id } = useParams({ strict: false }) as { id: string };
  const navigate = useNavigate();
  const { data: room, isLoading, isError } = useRoomById(id);

  if (isLoading) return <FullPageSpinner />;

  if (isError || !room) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="text-6xl mb-4">🏨</div>
          <h1 className="font-display text-2xl font-bold text-foreground mb-2">
            Room Not Found
          </h1>
          <p className="text-muted-foreground mb-6">
            The room you're looking for doesn't exist or may have been removed.
          </p>
          <button
            type="button"
            onClick={() => navigate({ to: "/rooms" })}
            className="btn-primary"
          >
            Back to Rooms
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Back nav */}
      <div className="mb-6">
        <Link
          to="/rooms"
          data-ocid="back-to-rooms"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Rooms
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column — main content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Title + badges */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <RoomTypeBadge roomType={room.roomType} />
              <AvailabilityBadge isAvailable={room.isAvailable} />
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              {room.name}
            </h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Users className="h-4 w-4" />
                Up to {Number(room.capacity)} guests
              </span>
              <span className="font-display font-bold text-primary text-xl">
                ${room.pricePerNight}
                <span className="text-muted-foreground font-normal text-sm">
                  {" "}
                  / night
                </span>
              </span>
            </div>
          </div>

          {/* Gallery */}
          <ImageGallery images={room.imageUrls} name={room.name} />

          {/* Description */}
          <div>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">
              About this room
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {room.description}
            </p>
          </div>

          {/* Amenities */}
          {room.amenities.length > 0 && (
            <div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                Amenities
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {room.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-2 bg-muted/40 rounded-lg px-3 py-2.5 text-sm text-foreground"
                  >
                    <Check className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="truncate">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Availability Checker */}
          <AvailabilityChecker roomId={room.id} />

          {/* House Rules */}
          <div>
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              House Rules
            </h2>
            <div className="bg-card border border-border rounded-xl divide-y divide-border overflow-hidden">
              {HOUSE_RULES.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-3 px-5 py-3.5 text-sm text-foreground"
                >
                  <Icon className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column — sticky booking card */}
        <div className="lg:col-span-1">
          <BookingSummaryCard
            pricePerNight={room.pricePerNight}
            roomId={room.id}
            isAvailable={room.isAvailable}
          />
        </div>
      </div>
    </Layout>
  );
}
