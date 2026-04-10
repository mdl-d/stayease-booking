import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { Car, Coffee, Users, Waves, Wifi, Wind } from "lucide-react";
import type { Room } from "../../types";
import { AvailabilityBadge, RoomTypeBadge } from "./StatusBadge";

interface RoomCardProps {
  room: Room;
  className?: string;
}

const amenityIcons: Record<string, typeof Wifi> = {
  WiFi: Wifi,
  "Free WiFi": Wifi,
  Parking: Car,
  "Free Parking": Car,
  Pool: Waves,
  "Swimming Pool": Waves,
  "Air Conditioning": Wind,
  AC: Wind,
  Breakfast: Coffee,
  "Free Breakfast": Coffee,
};

function AmenityIcon({ amenity }: { amenity: string }) {
  const Icon = amenityIcons[amenity];
  if (!Icon) return null;
  return (
    <span
      className="inline-flex items-center gap-1 text-xs text-muted-foreground"
      title={amenity}
    >
      <Icon className="h-3.5 w-3.5" />
    </span>
  );
}

export function RoomCard({ room, className }: RoomCardProps) {
  const heroImage = room.imageUrls[0] || "/assets/images/placeholder.svg";

  return (
    <article
      data-ocid="room-card"
      className={cn(
        "group bg-card rounded-xl border border-border overflow-hidden cursor-pointer",
        "transition-all duration-300 hover:shadow-elevated-hover hover:-translate-y-1",
        className,
      )}
    >
      <Link to="/rooms/$id" params={{ id: room.id }} className="block">
        <div className="relative overflow-hidden aspect-[4/3]">
          <img
            src={heroImage}
            alt={room.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "/assets/images/placeholder.svg";
            }}
          />
          <div className="absolute top-3 left-3">
            <RoomTypeBadge roomType={room.roomType} />
          </div>
          <div className="absolute top-3 right-3">
            <AvailabilityBadge isAvailable={room.isAvailable} />
          </div>
        </div>

        <div className="p-4">
          <h3 className="font-display font-semibold text-foreground text-lg leading-snug truncate mb-1">
            {room.name}
          </h3>

          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {room.description}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-muted-foreground text-sm">
              <Users className="h-4 w-4" />
              <span>Up to {Number(room.capacity)} guests</span>
            </div>
            <div className="flex items-center gap-1">
              {room.amenities.slice(0, 3).map((a) => (
                <AmenityIcon key={a} amenity={a} />
              ))}
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
            <div>
              <span className="text-2xl font-display font-bold text-primary">
                ${room.pricePerNight}
              </span>
              <span className="text-sm text-muted-foreground"> / night</span>
            </div>
            <span
              className={cn(
                "text-sm font-medium px-3 py-1.5 rounded-md transition-colors",
                room.isAvailable
                  ? "bg-accent text-accent-foreground"
                  : "bg-muted text-muted-foreground cursor-not-allowed",
              )}
            >
              {room.isAvailable ? "Book Now" : "Unavailable"}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
