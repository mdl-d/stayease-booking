import Types "../types/common";
import BookingLib "../lib/bookings";
import RoomLib "../lib/rooms";
import UserLib "../lib/users";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";

mixin (
  bookingStore : BookingLib.BookingStore,
  userStore : UserLib.UserStore,
  roomStore : RoomLib.RoomStore,
) {

  /// Admin: get all bookings
  public shared ({ caller }) func adminGetAllBookings() : async [Types.Booking] {
    if (not UserLib.isAdmin(userStore, caller)) {
      Runtime.trap("Unauthorized: admin access required");
    };
    BookingLib.getAllBookings(bookingStore)
  };

  /// Admin: get all registered users
  public shared ({ caller }) func adminGetAllUsers() : async [Types.User] {
    if (not UserLib.isAdmin(userStore, caller)) {
      Runtime.trap("Unauthorized: admin access required");
    };
    UserLib.getAllUsers(userStore)
  };

  /// Admin: update the status of a booking
  public shared ({ caller }) func adminUpdateBookingStatus(
    bookingId : Types.BookingId,
    status : Types.BookingStatus,
  ) : async Types.BookingResult {
    if (not UserLib.isAdmin(userStore, caller)) {
      return #err("Unauthorized: admin access required");
    };
    BookingLib.updateBookingStatus(bookingStore, bookingId, status)
  };

  /// Admin: set the role of a user
  public shared ({ caller }) func adminSetUserRole(
    userId : Types.UserId,
    role : Types.UserRole,
  ) : async Types.UserResult {
    if (not UserLib.isAdmin(userStore, caller)) {
      return #err("Unauthorized: admin access required");
    };
    UserLib.setUserRole(userStore, userId, role)
  };

  /// Admin: get platform statistics
  public shared ({ caller }) func adminGetStats() : async Types.AdminStats {
    if (not UserLib.isAdmin(userStore, caller)) {
      Runtime.trap("Unauthorized: admin access required");
    };
    let allRooms = RoomLib.getAllRooms(roomStore);
    let activeRooms = allRooms.filter(func r = r.isAvailable).size();
    let availableRooms = activeRooms; // same — isAvailable flag drives both
    let totalUsers = UserLib.getAllUsers(userStore).size();
    let totalBookings = BookingLib.getAllBookings(bookingStore).size();
    let revenue = BookingLib.computeRevenue(bookingStore);
    {
      totalBookings = totalBookings;
      activeRooms = activeRooms;
      availableRooms = availableRooms;
      totalUsers = totalUsers;
      revenue = revenue;
    }
  };
};
