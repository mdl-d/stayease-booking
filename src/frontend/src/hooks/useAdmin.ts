import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { UserId } from "../backend.d.ts";
import type {
  AdminStats,
  Booking,
  BookingStatus,
  Room,
  RoomType,
  User,
} from "../types";
import { UserRole } from "../types";
import { useBackend } from "./useBackend";

export function useAdminStats() {
  const { actor, isFetching } = useBackend();
  return useQuery<AdminStats>({
    queryKey: ["adminStats"],
    queryFn: async () => {
      if (!actor) throw new Error("Backend not ready");
      return actor.adminGetStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminAllBookings() {
  const { actor, isFetching } = useBackend();
  return useQuery<Booking[]>({
    queryKey: ["adminBookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminGetAllBookings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminAllUsers() {
  const { actor, isFetching } = useBackend();
  return useQuery<User[]>({
    queryKey: ["adminUsers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminGetAllUsers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminAddRoom() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (room: {
      name: string;
      description: string;
      pricePerNight: number;
      capacity: bigint;
      amenities: string[];
      imageUrls: string[];
      roomType: RoomType;
    }) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.adminAddRoom(
        room.name,
        room.description,
        room.pricePerNight,
        room.capacity,
        room.amenities,
        room.imageUrls,
        room.roomType,
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["rooms"] }),
  });
}

export function useAdminUpdateRoom() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (room: {
      id: string;
      name: string;
      description: string;
      pricePerNight: number;
      capacity: bigint;
      amenities: string[];
      imageUrls: string[];
      isAvailable: boolean;
      roomType: RoomType;
    }) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.adminUpdateRoom(
        room.id,
        room.name,
        room.description,
        room.pricePerNight,
        room.capacity,
        room.amenities,
        room.imageUrls,
        room.isAvailable,
        room.roomType,
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: (
      _data: Room,
      variables: {
        id: string;
        name: string;
        description: string;
        pricePerNight: number;
        capacity: bigint;
        amenities: string[];
        imageUrls: string[];
        isAvailable: boolean;
        roomType: RoomType;
      },
    ) => {
      queryClient.invalidateQueries({ queryKey: ["rooms"] });
      queryClient.invalidateQueries({ queryKey: ["room", variables.id] });
    },
  });
}

export function useAdminDeleteRoom() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.adminDeleteRoom(id);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["rooms"] }),
  });
}

export function useAdminUpdateBookingStatus() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      bookingId,
      status,
    }: {
      bookingId: string;
      status: BookingStatus;
    }) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.adminUpdateBookingStatus(bookingId, status);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["adminBookings"] }),
  });
}

export function useAdminSetUserRole() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      userId,
      role,
    }: {
      userId: UserId;
      role: UserRole;
    }) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.adminSetUserRole(userId, role);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["adminUsers"] }),
  });
}

export function useAdminSeedRooms() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Backend not ready");
      return actor.adminSeedRooms();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["rooms"] }),
  });
}

export { UserRole };
