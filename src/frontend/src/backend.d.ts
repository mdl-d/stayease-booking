import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type BookingId = string;
export type Timestamp = bigint;
export type RoomResult = {
    __kind__: "ok";
    ok: Room;
} | {
    __kind__: "err";
    err: string;
};
export interface User {
    id: UserId;
    createdAt: Timestamp;
    role: UserRole;
    fullName: string;
    isActive: boolean;
    email: string;
    phone: string;
    hashedPassword: string;
}
export type RoomId = string;
export interface Room {
    id: RoomId;
    imageUrls: Array<string>;
    pricePerNight: number;
    name: string;
    createdAt: Timestamp;
    isAvailable: boolean;
    description: string;
    amenities: Array<string>;
    capacity: bigint;
    roomType: RoomType;
}
export type BookingResult = {
    __kind__: "ok";
    ok: Booking;
} | {
    __kind__: "err";
    err: string;
};
export type UserId = Principal;
export interface AdminStats {
    availableRooms: bigint;
    revenue: number;
    activeRooms: bigint;
    totalBookings: bigint;
    totalUsers: bigint;
}
export interface Booking {
    id: BookingId;
    status: BookingStatus;
    checkIn: Timestamp;
    userId: UserId;
    guestCount: bigint;
    createdAt: Timestamp;
    checkOut: Timestamp;
    confirmationNumber: string;
    roomId: RoomId;
    totalPrice: number;
}
export type UserResult = {
    __kind__: "ok";
    ok: User;
} | {
    __kind__: "err";
    err: string;
};
export enum BookingStatus {
    Paid = "Paid",
    Confirmed = "Confirmed",
    Cancelled = "Cancelled",
    Pending = "Pending"
}
export enum RoomType {
    Suite = "Suite",
    Double = "Double",
    Deluxe = "Deluxe",
    Single = "Single"
}
export enum UserRole {
    User = "User",
    Admin = "Admin"
}
export interface backendInterface {
    adminAddRoom(name: string, description: string, pricePerNight: number, capacity: bigint, amenities: Array<string>, imageUrls: Array<string>, roomType: RoomType): Promise<RoomResult>;
    adminDeleteRoom(id: RoomId): Promise<{
        __kind__: "ok";
        ok: boolean;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminGetAllBookings(): Promise<Array<Booking>>;
    adminGetAllUsers(): Promise<Array<User>>;
    adminGetStats(): Promise<AdminStats>;
    adminSeedRooms(): Promise<string>;
    adminSetUserRole(userId: UserId, role: UserRole): Promise<UserResult>;
    adminUpdateBookingStatus(bookingId: BookingId, status: BookingStatus): Promise<BookingResult>;
    adminUpdateRoom(id: RoomId, name: string, description: string, pricePerNight: number, capacity: bigint, amenities: Array<string>, imageUrls: Array<string>, isAvailable: boolean, roomType: RoomType): Promise<RoomResult>;
    cancelBooking(bookingId: BookingId): Promise<BookingResult>;
    checkRoomAvailability(roomId: RoomId, checkIn: bigint, checkOut: bigint): Promise<boolean>;
    createBooking(roomId: RoomId, checkIn: bigint, checkOut: bigint, guestCount: bigint): Promise<BookingResult>;
    getAllRooms(): Promise<Array<Room>>;
    getMyBookings(): Promise<Array<Booking>>;
    getMyProfile(): Promise<{
        __kind__: "ok";
        ok: User;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getRoomById(id: RoomId): Promise<RoomResult>;
    loginUser(email: string, password: string): Promise<{
        __kind__: "ok";
        ok: User;
    } | {
        __kind__: "err";
        err: string;
    }>;
    registerUser(email: string, password: string, fullName: string, phone: string): Promise<UserResult>;
    searchRooms(searchText: string, minPrice: number | null, maxPrice: number | null, capacity: bigint | null, roomType: RoomType | null): Promise<Array<Room>>;
    simulatePayment(bookingId: BookingId, cardNumber: string, cardExpiry: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateMyProfile(fullName: string, phone: string, email: string): Promise<UserResult>;
}
