import Types "../types/common";
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Int "mo:core/Int";
import Float "mo:core/Float";

module {
  public type BookingStore = Map.Map<Types.BookingId, Types.Booking>;
  /// Index: roomId -> list of booking ids for overlap detection
  public type RoomBookingIndex = Map.Map<Types.RoomId, [Types.BookingId]>;

  /// Generate a unique booking id
  public func generateBookingId(roomId : Types.RoomId, userId : Types.UserId, timestamp : Int) : Types.BookingId {
    var hash : Nat = 5381;
    let combined = roomId # userId.toText();
    for (c in combined.toIter()) {
      let code = c.toNat32().toNat();
      hash := ((hash * 33) + code) % 1000000007;
    };
    let tsNat = Int.abs(timestamp);
    "bk_" # hash.toText() # "_" # tsNat.toText()
  };

  /// Generate a human-readable confirmation number
  public func generateConfirmationNumber(timestamp : Int) : Text {
    let tsNat = Int.abs(timestamp);
    let short = tsNat % 100000000;
    "STAY-" # short.toText()
  };

  /// Calculate total price for a booking (in nights)
  public func calculateTotalPrice(checkIn : Int, checkOut : Int, pricePerNight : Float) : Float {
    let nanosPerDay : Int = 86_400_000_000_000;
    let diffNanos = checkOut - checkIn;
    let nights = if (diffNanos <= 0) { 1 } else {
      let n = Int.abs(diffNanos) / Int.abs(nanosPerDay);
      if (n == 0) 1 else n
    };
    nights.toFloat() * pricePerNight
  };

  /// Check if a room has any confirmed/pending bookings overlapping with the given date range
  public func isRoomAvailable(
    store : BookingStore,
    roomIndex : RoomBookingIndex,
    roomId : Types.RoomId,
    checkIn : Int,
    checkOut : Int,
  ) : Bool {
    switch (roomIndex.get(roomId)) {
      case null true; // no bookings for this room
      case (?bookingIds) {
        for (bId in bookingIds.values()) {
          switch (store.get(bId)) {
            case null {};
            case (?booking) {
              let isActive = switch (booking.status) {
                case (#Pending) true;
                case (#Confirmed) true;
                case (#Paid) true;
                case (#Cancelled) false;
              };
              if (isActive) {
                // Overlap: checkIn < existingCheckOut AND checkOut > existingCheckIn
                if (checkIn < booking.checkOut and checkOut > booking.checkIn) {
                  return false;
                };
              };
            };
          };
        };
        true
      };
    }
  };

  /// Create a new booking with double-booking prevention
  public func createBooking(
    store : BookingStore,
    roomIndex : RoomBookingIndex,
    bookingId : Types.BookingId,
    roomId : Types.RoomId,
    userId : Types.UserId,
    checkIn : Int,
    checkOut : Int,
    guestCount : Nat,
    pricePerNight : Float,
    createdAt : Int,
  ) : Types.BookingResult {
    // Double-booking check
    if (not isRoomAvailable(store, roomIndex, roomId, checkIn, checkOut)) {
      return #err("Room not available for selected dates");
    };
    let totalPrice = calculateTotalPrice(checkIn, checkOut, pricePerNight);
    let confirmationNumber = generateConfirmationNumber(createdAt);
    let booking : Types.Booking = {
      id = bookingId;
      roomId = roomId;
      userId = userId;
      checkIn = checkIn;
      checkOut = checkOut;
      status = #Confirmed;
      totalPrice = totalPrice;
      guestCount = guestCount;
      confirmationNumber = confirmationNumber;
      createdAt = createdAt;
    };
    store.add(bookingId, booking);
    // Update room index
    let existing = switch (roomIndex.get(roomId)) {
      case null [];
      case (?ids) ids;
    };
    roomIndex.add(roomId, existing.concat([bookingId]));
    #ok(booking)
  };

  /// Cancel a booking (only owner or admin can cancel — admin check done in mixin)
  public func cancelBooking(
    store : BookingStore,
    _roomIndex : RoomBookingIndex,
    bookingId : Types.BookingId,
    caller : Types.UserId,
  ) : Types.BookingResult {
    switch (store.get(bookingId)) {
      case null { #err("Booking not found") };
      case (?booking) {
        if (not Principal.equal(booking.userId, caller)) {
          return #err("Not authorized to cancel this booking");
        };
        switch (booking.status) {
          case (#Cancelled) { #err("Booking is already cancelled") };
          case (_) {
            let updated = { booking with status = #Cancelled };
            store.add(bookingId, updated);
            #ok(updated)
          };
        }
      };
    }
  };

  /// Cancel booking as admin (no ownership check)
  public func adminCancelBooking(
    store : BookingStore,
    bookingId : Types.BookingId,
  ) : Types.BookingResult {
    switch (store.get(bookingId)) {
      case null { #err("Booking not found") };
      case (?booking) {
        let updated = { booking with status = #Cancelled };
        store.add(bookingId, updated);
        #ok(updated)
      };
    }
  };

  /// Simulate a payment and mark booking as paid
  public func simulatePayment(
    store : BookingStore,
    bookingId : Types.BookingId,
    caller : Types.UserId,
    cardNumber : Text,
    _cardExpiry : Text,
  ) : { #ok : Text; #err : Text } {
    switch (store.get(bookingId)) {
      case null { #err("Booking not found") };
      case (?booking) {
        if (not Principal.equal(booking.userId, caller)) {
          return #err("Not authorized");
        };
        switch (booking.status) {
          case (#Cancelled) { #err("Cannot pay for a cancelled booking") };
          case (#Paid) { #err("Booking is already paid") };
          case (_) {
            // Minimal card validation
            if (cardNumber.size() < 12) {
              return #err("Invalid card number");
            };
            let updated = { booking with status = #Paid };
            store.add(bookingId, updated);
            #ok("Payment successful. Confirmation: " # booking.confirmationNumber)
          };
        }
      };
    }
  };

  /// Get all bookings for a specific user
  public func getBookingsForUser(
    store : BookingStore,
    userId : Types.UserId,
  ) : [Types.Booking] {
    let result = List.empty<Types.Booking>();
    for ((_, b) in store.entries()) {
      if (Principal.equal(b.userId, userId)) {
        result.add(b);
      };
    };
    result.toArray()
  };

  /// Get all bookings (admin operation)
  public func getAllBookings(store : BookingStore) : [Types.Booking] {
    let result = List.empty<Types.Booking>();
    for ((_, b) in store.entries()) {
      result.add(b);
    };
    result.toArray()
  };

  /// Update booking status (admin operation)
  public func updateBookingStatus(
    store : BookingStore,
    bookingId : Types.BookingId,
    status : Types.BookingStatus,
  ) : Types.BookingResult {
    switch (store.get(bookingId)) {
      case null { #err("Booking not found") };
      case (?booking) {
        let updated = { booking with status = status };
        store.add(bookingId, updated);
        #ok(updated)
      };
    }
  };

  /// Compute revenue statistics from all paid bookings
  public func computeRevenue(store : BookingStore) : Float {
    var total : Float = 0.0;
    for ((_, b) in store.entries()) {
      switch (b.status) {
        case (#Paid) { total += b.totalPrice };
        case (_) {};
      };
    };
    total
  };
};
