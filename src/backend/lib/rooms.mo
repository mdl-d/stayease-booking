import Types "../types/common";
import Map "mo:core/Map";
import List "mo:core/List";

module {
  public type RoomStore = Map.Map<Types.RoomId, Types.Room>;

  /// Generate a unique room id
  public func generateRoomId(name : Text, timestamp : Int) : Types.RoomId {
    var hash : Nat = 5381;
    for (c in name.toIter()) {
      let code = c.toNat32().toNat();
      hash := ((hash * 33) + code) % 1000000007;
    };
    "room_" # hash.toText() # "_" # timestamp.toText()
  };

  /// Add a new room to the store
  public func addRoom(
    store : RoomStore,
    id : Types.RoomId,
    name : Text,
    description : Text,
    pricePerNight : Float,
    capacity : Nat,
    amenities : [Text],
    imageUrls : [Text],
    roomType : Types.RoomType,
    createdAt : Int,
  ) : Types.RoomResult {
    if (store.containsKey(id)) {
      return #err("Room with this id already exists");
    };
    let room : Types.Room = {
      id = id;
      name = name;
      description = description;
      pricePerNight = pricePerNight;
      capacity = capacity;
      amenities = amenities;
      imageUrls = imageUrls;
      isAvailable = true;
      roomType = roomType;
      createdAt = createdAt;
    };
    store.add(id, room);
    #ok(room)
  };

  /// Update an existing room record
  public func updateRoom(
    store : RoomStore,
    id : Types.RoomId,
    name : Text,
    description : Text,
    pricePerNight : Float,
    capacity : Nat,
    amenities : [Text],
    imageUrls : [Text],
    isAvailable : Bool,
    roomType : Types.RoomType,
  ) : Types.RoomResult {
    switch (store.get(id)) {
      case null { #err("Room not found") };
      case (?room) {
        let updated = {
          room with
          name = name;
          description = description;
          pricePerNight = pricePerNight;
          capacity = capacity;
          amenities = amenities;
          imageUrls = imageUrls;
          isAvailable = isAvailable;
          roomType = roomType;
        };
        store.add(id, updated);
        #ok(updated)
      };
    }
  };

  /// Delete a room from the store
  public func deleteRoom(store : RoomStore, id : Types.RoomId) : { #ok : Bool; #err : Text } {
    switch (store.get(id)) {
      case null { #err("Room not found") };
      case (?_) {
        store.remove(id);
        #ok(true)
      };
    }
  };

  /// Get a room by id
  public func getRoom(store : RoomStore, id : Types.RoomId) : Types.RoomResult {
    switch (store.get(id)) {
      case null { #err("Room not found") };
      case (?room) { #ok(room) };
    }
  };

  /// Return all rooms as an array
  public func getAllRooms(store : RoomStore) : [Types.Room] {
    let result = List.empty<Types.Room>();
    for ((_, r) in store.entries()) {
      result.add(r);
    };
    result.toArray()
  };

  /// Search and filter rooms by query text, price range, capacity, and type
  public func searchRooms(
    store : RoomStore,
    searchText : Text,
    minPrice : ?Float,
    maxPrice : ?Float,
    capacity : ?Nat,
    roomType : ?Types.RoomType,
  ) : [Types.Room] {
    let lowerSearch = searchText.toLower();
    let result = List.empty<Types.Room>();
    for ((_, room) in store.entries()) {
      // Text filter (empty = match all)
      let textMatch = if (lowerSearch.size() == 0) {
        true
      } else {
        room.name.toLower().contains(#text lowerSearch) or
        room.description.toLower().contains(#text lowerSearch)
      };
      // Price range filter
      let minMatch = switch (minPrice) {
        case null true;
        case (?min) room.pricePerNight >= min;
      };
      let maxMatch = switch (maxPrice) {
        case null true;
        case (?max) room.pricePerNight <= max;
      };
      // Capacity filter
      let capMatch = switch (capacity) {
        case null true;
        case (?cap) room.capacity >= cap;
      };
      // Room type filter
      let typeMatch = switch (roomType) {
        case null true;
        case (?rt) {
          switch (room.roomType, rt) {
            case (#Single, #Single) true;
            case (#Double, #Double) true;
            case (#Suite, #Suite) true;
            case (#Deluxe, #Deluxe) true;
            case (_, _) false;
          }
        };
      };
      if (textMatch and minMatch and maxMatch and capMatch and typeMatch) {
        result.add(room);
      };
    };
    result.toArray()
  };
};
