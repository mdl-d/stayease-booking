import Types "../types/common";
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";

module {
  public type UserStore = Map.Map<Types.UserId, Types.User>;
  public type EmailIndex = Map.Map<Text, Types.UserId>;

  /// Hash a password using a simple deterministic method
  public func hashPassword(password : Text) : Text {
    let salt = "guesthaus_salt_v1";
    let combined = salt # password;
    var hash : Nat = 5381;
    for (c in combined.toIter()) {
      let code = c.toNat32().toNat();
      hash := ((hash * 33) + code) % 4294967296;
    };
    "h_" # hash.toText() # "_" # password.size().toText()
  };

  /// Store a user record keyed by principal
  public func storeUser(
    store : UserStore,
    emailIndex : EmailIndex,
    user : Types.User,
  ) {
    store.add(user.id, user);
    emailIndex.add(user.email, user.id);
  };

  /// Find a user by email and verify password hash
  public func loginUser(
    store : UserStore,
    emailIndex : EmailIndex,
    email : Text,
    hashedPassword : Text,
  ) : { #ok : Types.User; #err : Text } {
    switch (emailIndex.get(email)) {
      case null { #err("Invalid email or password") };
      case (?userId) {
        switch (store.get(userId)) {
          case null { #err("Invalid email or password") };
          case (?user) {
            if (user.hashedPassword == hashedPassword) {
              if (user.isActive) {
                #ok(user)
              } else {
                #err("Account is inactive")
              }
            } else {
              #err("Invalid email or password")
            }
          };
        }
      };
    }
  };

  /// Get a user by their principal id
  public func getUser(store : UserStore, userId : Types.UserId) : ?Types.User {
    store.get(userId)
  };

  /// Find a user by email address
  public func getUserByEmail(
    store : UserStore,
    emailIndex : EmailIndex,
    email : Text,
  ) : ?Types.User {
    switch (emailIndex.get(email)) {
      case null null;
      case (?userId) store.get(userId);
    }
  };

  /// Update profile fields for a user
  public func updateProfile(
    store : UserStore,
    emailIndex : EmailIndex,
    userId : Types.UserId,
    fullName : Text,
    phone : Text,
    email : Text,
  ) : Types.UserResult {
    switch (store.get(userId)) {
      case null { #err("User not found") };
      case (?user) {
        // If email changed, check new email not taken by another user
        if (user.email != email) {
          switch (emailIndex.get(email)) {
            case (?otherId) {
              if (not Principal.equal(otherId, userId)) {
                return #err("Email already in use");
              }
            };
            case null {};
          };
          emailIndex.remove(user.email);
          emailIndex.add(email, userId);
        };
        let updated = { user with fullName = fullName; phone = phone; email = email };
        store.add(userId, updated);
        #ok(updated)
      };
    }
  };

  /// Set the role of a user (admin operation)
  public func setUserRole(
    store : UserStore,
    userId : Types.UserId,
    role : Types.UserRole,
  ) : Types.UserResult {
    switch (store.get(userId)) {
      case null { #err("User not found") };
      case (?user) {
        let updated = { user with role = role };
        store.add(userId, updated);
        #ok(updated)
      };
    }
  };

  /// Check if a caller has admin role
  public func isAdmin(store : UserStore, caller : Types.UserId) : Bool {
    switch (store.get(caller)) {
      case null false;
      case (?user) {
        switch (user.role) {
          case (#Admin) true;
          case (_) false;
        }
      };
    }
  };

  /// Return all users as an array
  public func getAllUsers(store : UserStore) : [Types.User] {
    let result = List.empty<Types.User>();
    for ((_, u) in store.entries()) {
      result.add(u);
    };
    result.toArray()
  };
};
