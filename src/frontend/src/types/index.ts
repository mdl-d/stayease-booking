// Re-export types from backend.d.ts (type-only)
export type {
  Room,
  Booking,
  User,
  AdminStats,
  RoomId,
  BookingId,
  UserId,
} from "../backend.d.ts";

// Re-export enums as values (from backend.ts which has concrete enum definitions)
export { BookingStatus, RoomType, UserRole } from "../backend";

export interface SearchParams {
  searchText: string;
  minPrice: number | null;
  maxPrice: number | null;
  capacity: bigint | null;
  roomType: import("../backend").RoomType | null;
}

export interface BookingFormData {
  roomId: string;
  checkIn: Date;
  checkOut: Date;
  guestCount: number;
}

export interface PaymentFormData {
  bookingId: string;
  cardNumber: string;
  cardExpiry: string;
}
