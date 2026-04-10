import Map "mo:core/Map";

import Types "types/common";
import UserLib "lib/users";
import RoomLib "lib/rooms";
import BookingLib "lib/bookings";

import UsersApi "mixins/users-api";
import RoomsApi "mixins/rooms-api";
import BookingsApi "mixins/bookings-api";
import AdminApi "mixins/admin-api";

actor {
  // --- Stable state ---
  let userStore : UserLib.UserStore = Map.empty<Types.UserId, Types.User>();
  let emailIndex : UserLib.EmailIndex = Map.empty<Text, Types.UserId>();
  let roomStore : RoomLib.RoomStore = Map.empty<Types.RoomId, Types.Room>();
  let bookingStore : BookingLib.BookingStore = Map.empty<Types.BookingId, Types.Booking>();
  let roomBookingIndex : BookingLib.RoomBookingIndex = Map.empty<Types.RoomId, [Types.BookingId]>();

  // --- Mixin composition ---
  include UsersApi(userStore, emailIndex);
  include RoomsApi(roomStore, userStore);
  include BookingsApi(bookingStore, roomBookingIndex, roomStore, userStore);
  include AdminApi(bookingStore, userStore, roomStore);
};
