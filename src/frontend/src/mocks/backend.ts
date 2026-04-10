import type { backendInterface, Room, Booking, User, AdminStats, RoomResult, BookingResult, UserResult } from "../backend";
import { BookingStatus, RoomType, UserRole } from "../backend";
import type { Principal } from "@icp-sdk/core/principal";

const fakePrincipal = { toText: () => "aaaaa-aa", compareTo: () => 0, isAnonymous: () => false } as unknown as Principal;

const sampleRooms: Room[] = [
  {
    id: "room-001",
    name: "Deluxe Ocean View Suite",
    description: "Spacious suite with panoramic ocean views, featuring a king-size bed, en-suite bathroom with jacuzzi, and private balcony.",
    pricePerNight: 189,
    capacity: BigInt(2),
    roomType: RoomType.Suite,
    isAvailable: true,
    amenities: ["Free WiFi", "Air Conditioning", "Mini Bar", "Ocean View", "Jacuzzi", "Balcony"],
    imageUrls: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800"
    ],
    createdAt: BigInt(Date.now()) * BigInt(1_000_000),
  },
  {
    id: "room-002",
    name: "Classic Double Room",
    description: "Comfortable double room with modern amenities, perfect for couples or solo travelers seeking a relaxed stay.",
    pricePerNight: 99,
    capacity: BigInt(2),
    roomType: RoomType.Double,
    isAvailable: true,
    amenities: ["Free WiFi", "Air Conditioning", "Flat Screen TV", "Tea & Coffee"],
    imageUrls: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"
    ],
    createdAt: BigInt(Date.now()) * BigInt(1_000_000),
  },
  {
    id: "room-003",
    name: "Premium Deluxe Room",
    description: "Elegant deluxe room with garden views, luxurious bedding and upscale bathroom amenities for a premium experience.",
    pricePerNight: 149,
    capacity: BigInt(2),
    roomType: RoomType.Deluxe,
    isAvailable: false,
    amenities: ["Free WiFi", "Air Conditioning", "Garden View", "Premium Toiletries", "Bathtub"],
    imageUrls: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800"
    ],
    createdAt: BigInt(Date.now()) * BigInt(1_000_000),
  },
  {
    id: "room-004",
    name: "Cozy Single Room",
    description: "Well-appointed single room ideal for solo travelers, featuring all essential amenities and a comfortable workspace.",
    pricePerNight: 69,
    capacity: BigInt(1),
    roomType: RoomType.Single,
    isAvailable: true,
    amenities: ["Free WiFi", "Air Conditioning", "Work Desk", "City View"],
    imageUrls: [
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800"
    ],
    createdAt: BigInt(Date.now()) * BigInt(1_000_000),
  },
];

const sampleBookings: Booking[] = [
  {
    id: "booking-001",
    roomId: "room-001",
    userId: fakePrincipal,
    checkIn: BigInt(new Date("2026-04-15").getTime()) * BigInt(1_000_000),
    checkOut: BigInt(new Date("2026-04-18").getTime()) * BigInt(1_000_000),
    guestCount: BigInt(2),
    totalPrice: 567,
    status: BookingStatus.Confirmed,
    confirmationNumber: "GH-2026-001",
    createdAt: BigInt(Date.now()) * BigInt(1_000_000),
  },
  {
    id: "booking-002",
    roomId: "room-002",
    userId: fakePrincipal,
    checkIn: BigInt(new Date("2026-05-01").getTime()) * BigInt(1_000_000),
    checkOut: BigInt(new Date("2026-05-04").getTime()) * BigInt(1_000_000),
    guestCount: BigInt(1),
    totalPrice: 297,
    status: BookingStatus.Pending,
    confirmationNumber: "GH-2026-002",
    createdAt: BigInt(Date.now()) * BigInt(1_000_000),
  },
];

const sampleUser: User = {
  id: fakePrincipal,
  email: "guest@example.com",
  fullName: "Jane Smith",
  phone: "+1 (555) 123-4567",
  role: UserRole.User,
  isActive: true,
  hashedPassword: "***",
  createdAt: BigInt(Date.now()) * BigInt(1_000_000),
};

const adminStats: AdminStats = {
  totalBookings: BigInt(124),
  availableRooms: BigInt(8),
  activeRooms: BigInt(12),
  totalUsers: BigInt(87),
  revenue: 18450,
};

export const mockBackend: backendInterface = {
  getAllRooms: async () => sampleRooms,

  getRoomById: async (id: string): Promise<RoomResult> => {
    const room = sampleRooms.find((r) => r.id === id);
    return room ? { __kind__: "ok", ok: room } : { __kind__: "err", err: "Room not found" };
  },

  searchRooms: async (searchText, minPrice, maxPrice, capacity, roomType) => {
    return sampleRooms.filter((r) => {
      if (searchText && !r.name.toLowerCase().includes(searchText.toLowerCase())) return false;
      if (minPrice !== null && r.pricePerNight < minPrice) return false;
      if (maxPrice !== null && r.pricePerNight > maxPrice) return false;
      if (capacity !== null && r.capacity < capacity) return false;
      if (roomType !== null && r.roomType !== roomType) return false;
      return true;
    });
  },

  getMyBookings: async () => sampleBookings,

  getMyProfile: async () => ({ __kind__: "ok", ok: sampleUser }),

  createBooking: async (roomId, checkIn, checkOut, guestCount): Promise<BookingResult> => {
    const room = sampleRooms.find((r) => r.id === roomId);
    if (!room) return { __kind__: "err", err: "Room not found" };
    const nights = Number((checkOut - checkIn) / BigInt(86_400_000_000_000));
    const booking: Booking = {
      id: "booking-new",
      roomId,
      userId: fakePrincipal,
      checkIn,
      checkOut,
      guestCount,
      totalPrice: room.pricePerNight * nights,
      status: BookingStatus.Pending,
      confirmationNumber: "GH-2026-NEW",
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
    };
    return { __kind__: "ok", ok: booking };
  },

  cancelBooking: async (bookingId): Promise<BookingResult> => {
    const booking = sampleBookings.find((b) => b.id === bookingId);
    if (!booking) return { __kind__: "err", err: "Booking not found" };
    return { __kind__: "ok", ok: { ...booking, status: BookingStatus.Cancelled } };
  },

  checkRoomAvailability: async () => true,

  registerUser: async (email, _password, fullName, phone): Promise<UserResult> => ({
    __kind__: "ok",
    ok: { ...sampleUser, email, fullName, phone },
  }),

  loginUser: async () => ({ __kind__: "ok", ok: sampleUser }),

  updateMyProfile: async (fullName, phone, email): Promise<UserResult> => ({
    __kind__: "ok",
    ok: { ...sampleUser, fullName, phone, email },
  }),

  simulatePayment: async () => ({ __kind__: "ok", ok: "Payment processed successfully. Confirmation: PAY-2026-001" }),

  adminGetStats: async () => adminStats,

  adminGetAllBookings: async () => sampleBookings,

  adminGetAllUsers: async () => [sampleUser],

  adminAddRoom: async (_name, _desc, _price, _cap, _amenities, _urls, _type): Promise<RoomResult> => ({
    __kind__: "ok",
    ok: { ...sampleRooms[0], id: "room-new", name: _name },
  }),

  adminUpdateRoom: async (id, name, desc, price, cap, amenities, urls, isAvailable, type): Promise<RoomResult> => ({
    __kind__: "ok",
    ok: { ...sampleRooms[0], id, name, description: desc, pricePerNight: price, capacity: cap, amenities, imageUrls: urls, isAvailable, roomType: type },
  }),

  adminDeleteRoom: async () => ({ __kind__: "ok", ok: true }),

  adminSeedRooms: async () => "Seeded 4 sample rooms successfully",

  adminSetUserRole: async (_userId, role): Promise<UserResult> => ({
    __kind__: "ok",
    ok: { ...sampleUser, role },
  }),

  adminUpdateBookingStatus: async (bookingId, status): Promise<BookingResult> => {
    const booking = sampleBookings.find((b) => b.id === bookingId);
    if (!booking) return { __kind__: "err", err: "Booking not found" };
    return { __kind__: "ok", ok: { ...booking, status } };
  },
};
