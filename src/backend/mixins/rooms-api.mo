import Types "../types/common";
import RoomLib "../lib/rooms";
import UserLib "../lib/users";
import Time "mo:core/Time";

mixin (
  roomStore : RoomLib.RoomStore,
  userStore : UserLib.UserStore,
) {

  /// Get all rooms
  public query func getAllRooms() : async [Types.Room] {
    RoomLib.getAllRooms(roomStore)
  };

  /// Get a room by id
  public query func getRoomById(id : Types.RoomId) : async Types.RoomResult {
    RoomLib.getRoom(roomStore, id)
  };

  /// Search and filter rooms
  public query func searchRooms(
    searchText : Text,
    minPrice : ?Float,
    maxPrice : ?Float,
    capacity : ?Nat,
    roomType : ?Types.RoomType,
  ) : async [Types.Room] {
    RoomLib.searchRooms(roomStore, searchText, minPrice, maxPrice, capacity, roomType)
  };

  /// Admin: add a new room
  public shared ({ caller }) func adminAddRoom(
    name : Text,
    description : Text,
    pricePerNight : Float,
    capacity : Nat,
    amenities : [Text],
    imageUrls : [Text],
    roomType : Types.RoomType,
  ) : async Types.RoomResult {
    if (not UserLib.isAdmin(userStore, caller)) {
      return #err("Unauthorized: admin access required");
    };
    let now = Time.now();
    let id = RoomLib.generateRoomId(name, now);
    RoomLib.addRoom(roomStore, id, name, description, pricePerNight, capacity, amenities, imageUrls, roomType, now)
  };

  /// Admin: update an existing room
  public shared ({ caller }) func adminUpdateRoom(
    id : Types.RoomId,
    name : Text,
    description : Text,
    pricePerNight : Float,
    capacity : Nat,
    amenities : [Text],
    imageUrls : [Text],
    isAvailable : Bool,
    roomType : Types.RoomType,
  ) : async Types.RoomResult {
    if (not UserLib.isAdmin(userStore, caller)) {
      return #err("Unauthorized: admin access required");
    };
    RoomLib.updateRoom(roomStore, id, name, description, pricePerNight, capacity, amenities, imageUrls, isAvailable, roomType)
  };

  /// Admin: delete a room
  public shared ({ caller }) func adminDeleteRoom(id : Types.RoomId) : async { #ok : Bool; #err : Text } {
    if (not UserLib.isAdmin(userStore, caller)) {
      return #err("Unauthorized: admin access required");
    };
    RoomLib.deleteRoom(roomStore, id)
  };

  /// Admin: seed default rooms for demo
  public shared ({ caller }) func adminSeedRooms() : async Text {
    if (not UserLib.isAdmin(userStore, caller)) {
      return "Unauthorized: admin access required";
    };
    let now = Time.now();
    let seedData : [(Text, Text, Float, Nat, [Text], Types.RoomType)] = [
      (
        "Serenity Single",
        "A cozy single room with a garden view, perfect for solo travelers seeking peace and comfort.",
        79.0,
        1,
        ["Free Wi-Fi", "Air Conditioning", "Flat-screen TV", "Private Bathroom", "Daily Housekeeping"],
        #Single,
      ),
      (
        "Ocean Breeze Double",
        "Spacious double room with stunning ocean views and a private balcony for romantic getaways.",
        129.0,
        2,
        ["Free Wi-Fi", "Air Conditioning", "Flat-screen TV", "Private Bathroom", "Balcony", "Mini Fridge", "Room Service"],
        #Double,
      ),
      (
        "Family Comfort Suite",
        "Large suite designed for families with a separate living area, bunk beds, and all modern amenities.",
        189.0,
        4,
        ["Free Wi-Fi", "Air Conditioning", "Flat-screen TV", "Private Bathroom", "Living Area", "Mini Fridge", "Kitchenette", "Room Service"],
        #Suite,
      ),
      (
        "Executive Deluxe",
        "Premium deluxe room with executive desk, plush king-size bed, and panoramic city views.",
        219.0,
        2,
        ["Free Wi-Fi", "Air Conditioning", "Smart TV", "Private Bathroom", "Jacuzzi", "Mini Bar", "Room Service", "Bathrobes", "Slippers"],
        #Deluxe,
      ),
      (
        "Garden Double",
        "Charming double room with direct garden access, ideal for nature lovers and couples.",
        109.0,
        2,
        ["Free Wi-Fi", "Air Conditioning", "Flat-screen TV", "Private Bathroom", "Garden Access", "Tea/Coffee Maker"],
        #Double,
      ),
      (
        "Royal Penthouse Suite",
        "The ultimate luxury experience with a private terrace, butler service, and breathtaking 360-degree views.",
        399.0,
        2,
        ["Free Wi-Fi", "Air Conditioning", "Smart TV", "Private Bathroom", "Private Terrace", "Butler Service", "Jacuzzi", "Mini Bar", "Dining Area", "Premium Toiletries"],
        #Suite,
      ),
    ];
    var count : Int = 0;
    for ((name, desc, price, cap, amenities, rt) in seedData.values()) {
      let id = RoomLib.generateRoomId(name, now + count);
      switch (RoomLib.addRoom(roomStore, id, name, desc, price, cap, amenities, [], rt, now)) {
        case (#ok(_)) { count += 1 };
        case (#err(_)) {}; // skip if already exists
      };
    };
    "Seeded " # count.toText() # " rooms successfully"
  };
};
