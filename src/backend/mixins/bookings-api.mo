import Types "../types/common";
import BookingLib "../lib/bookings";
import RoomLib "../lib/rooms";
import UserLib "../lib/users";
import Time "mo:core/Time";

mixin (
  bookingStore : BookingLib.BookingStore,
  roomBookingIndex : BookingLib.RoomBookingIndex,
  roomStore : RoomLib.RoomStore,
  userStore : UserLib.UserStore,
) {

  /// Check if a room is available for the given date range
  public query func checkRoomAvailability(
    roomId : Types.RoomId,
    checkIn : Int,
    checkOut : Int,
  ) : async Bool {
    BookingLib.isRoomAvailable(bookingStore, roomBookingIndex, roomId, checkIn, checkOut)
  };

  /// Create a booking for the calling user
  public shared ({ caller }) func createBooking(
    roomId : Types.RoomId,
    checkIn : Int,
    checkOut : Int,
    guestCount : Nat,
  ) : async Types.BookingResult {
    if (caller.isAnonymous()) {
      return #err("Must be authenticated to book");
    };
    if (checkOut <= checkIn) {
      return #err("Check-out date must be after check-in date");
    };
    // Verify room exists and is active
    switch (RoomLib.getRoom(roomStore, roomId)) {
      case (#err(msg)) { return #err(msg) };
      case (#ok(room)) {
        if (not room.isAvailable) {
          return #err("Room is not available for booking");
        };
        if (guestCount > room.capacity) {
          return #err("Guest count exceeds room capacity");
        };
        let now = Time.now();
        let bookingId = BookingLib.generateBookingId(roomId, caller, now);
        BookingLib.createBooking(
          bookingStore,
          roomBookingIndex,
          bookingId,
          roomId,
          caller,
          checkIn,
          checkOut,
          guestCount,
          room.pricePerNight,
          now,
        )
      };
    }
  };

  /// Cancel a booking (must be the booking owner, or admin cancels via admin endpoint)
  public shared ({ caller }) func cancelBooking(bookingId : Types.BookingId) : async Types.BookingResult {
    if (caller.isAnonymous()) {
      return #err("Must be authenticated");
    };
    // Admin can cancel any booking
    if (UserLib.isAdmin(userStore, caller)) {
      return BookingLib.adminCancelBooking(bookingStore, bookingId);
    };
    BookingLib.cancelBooking(bookingStore, roomBookingIndex, bookingId, caller)
  };

  /// Get all bookings for the calling user
  public shared ({ caller }) func getMyBookings() : async [Types.Booking] {
    if (caller.isAnonymous()) {
      return [];
    };
    BookingLib.getBookingsForUser(bookingStore, caller)
  };

  /// Simulate payment for a booking
  public shared ({ caller }) func simulatePayment(
    bookingId : Types.BookingId,
    cardNumber : Text,
    cardExpiry : Text,
  ) : async { #ok : Text; #err : Text } {
    if (caller.isAnonymous()) {
      return #err("Must be authenticated");
    };
    BookingLib.simulatePayment(bookingStore, bookingId, caller, cardNumber, cardExpiry)
  };
};
