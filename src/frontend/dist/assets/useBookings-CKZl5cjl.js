import { f as useBackend, g as useQuery, h as useQueryClient } from "./index-BUwMmFMU.js";
import { u as useMutation } from "./useMutation-BScDfT2o.js";
function useMyBookings(enabled = true) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["myBookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyBookings();
    },
    enabled: !!actor && !isFetching && enabled
  });
}
function useCheckAvailability(roomId, checkIn, checkOut) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: [
      "availability",
      roomId,
      checkIn == null ? void 0 : checkIn.toString(),
      checkOut == null ? void 0 : checkOut.toString()
    ],
    queryFn: async () => {
      if (!actor || !roomId || !checkIn || !checkOut) return false;
      return actor.checkRoomAvailability(roomId, checkIn, checkOut);
    },
    enabled: !!actor && !isFetching && !!roomId && !!checkIn && !!checkOut
  });
}
function useCreateBooking() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      roomId,
      checkIn,
      checkOut,
      guestCount
    }) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.createBooking(
        roomId,
        checkIn,
        checkOut,
        guestCount
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myBookings"] });
      queryClient.invalidateQueries({ queryKey: ["rooms"] });
    }
  });
}
function useCancelBooking() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (bookingId) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.cancelBooking(bookingId);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myBookings"] });
      queryClient.invalidateQueries({ queryKey: ["rooms"] });
    }
  });
}
function useSimulatePayment() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      bookingId,
      cardNumber,
      cardExpiry
    }) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.simulatePayment(
        bookingId,
        cardNumber,
        cardExpiry
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myBookings"] });
    }
  });
}
export {
  useCreateBooking as a,
  useSimulatePayment as b,
  useMyBookings as c,
  useCancelBooking as d,
  useCheckAvailability as u
};
