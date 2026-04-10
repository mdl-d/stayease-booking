import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Booking, BookingStatus } from "../types";
import { useBackend } from "./useBackend";

export function useMyBookings(enabled = true) {
  const { actor, isFetching } = useBackend();
  return useQuery<Booking[]>({
    queryKey: ["myBookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyBookings();
    },
    enabled: !!actor && !isFetching && enabled,
  });
}

export function useCheckAvailability(
  roomId: string | undefined,
  checkIn: bigint | null,
  checkOut: bigint | null,
) {
  const { actor, isFetching } = useBackend();
  return useQuery<boolean>({
    queryKey: [
      "availability",
      roomId,
      checkIn?.toString(),
      checkOut?.toString(),
    ],
    queryFn: async () => {
      if (!actor || !roomId || !checkIn || !checkOut) return false;
      return actor.checkRoomAvailability(roomId, checkIn, checkOut);
    },
    enabled: !!actor && !isFetching && !!roomId && !!checkIn && !!checkOut,
  });
}

export function useCreateBooking() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      roomId,
      checkIn,
      checkOut,
      guestCount,
    }: {
      roomId: string;
      checkIn: bigint;
      checkOut: bigint;
      guestCount: bigint;
    }) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.createBooking(
        roomId,
        checkIn,
        checkOut,
        guestCount,
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myBookings"] });
      queryClient.invalidateQueries({ queryKey: ["rooms"] });
    },
  });
}

export function useCancelBooking() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (bookingId: string) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.cancelBooking(bookingId);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myBookings"] });
      queryClient.invalidateQueries({ queryKey: ["rooms"] });
    },
  });
}

export function useSimulatePayment() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      bookingId,
      cardNumber,
      cardExpiry,
    }: {
      bookingId: string;
      cardNumber: string;
      cardExpiry: string;
    }) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.simulatePayment(
        bookingId,
        cardNumber,
        cardExpiry,
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myBookings"] });
    },
  });
}

export type { BookingStatus };
