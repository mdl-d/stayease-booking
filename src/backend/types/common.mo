import Principal "mo:core/Principal";

module {
  public type UserId = Principal;
  public type RoomId = Text;
  public type BookingId = Text;
  public type Timestamp = Int;

  public type BookingStatus = {
    #Pending;
    #Confirmed;
    #Cancelled;
    #Paid;
  };

  public type RoomType = {
    #Single;
    #Double;
    #Suite;
    #Deluxe;
  };

  public type UserRole = {
    #User;
    #Admin;
  };

  public type Room = {
    id : RoomId;
    name : Text;
    description : Text;
    pricePerNight : Float;
    capacity : Nat;
    amenities : [Text];
    imageUrls : [Text];
    isAvailable : Bool;
    roomType : RoomType;
    createdAt : Timestamp;
  };

  public type User = {
    id : UserId;
    email : Text;
    hashedPassword : Text;
    fullName : Text;
    phone : Text;
    role : UserRole;
    isActive : Bool;
    createdAt : Timestamp;
  };

  public type Booking = {
    id : BookingId;
    roomId : RoomId;
    userId : UserId;
    checkIn : Timestamp;
    checkOut : Timestamp;
    status : BookingStatus;
    totalPrice : Float;
    guestCount : Nat;
    confirmationNumber : Text;
    createdAt : Timestamp;
  };

  public type BookingResult = { #ok : Booking; #err : Text };
  public type UserResult = { #ok : User; #err : Text };
  public type RoomResult = { #ok : Room; #err : Text };

  public type AdminStats = {
    totalBookings : Nat;
    activeRooms : Nat;
    availableRooms : Nat;
    totalUsers : Nat;
    revenue : Float;
  };
};
