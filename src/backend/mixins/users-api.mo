import Types "../types/common";
import UserLib "../lib/users";
import Time "mo:core/Time";

mixin (
  userStore : UserLib.UserStore,
  emailIndex : UserLib.EmailIndex,
) {

  /// Register a new user account
  public shared ({ caller }) func registerUser(
    email : Text,
    password : Text,
    fullName : Text,
    phone : Text,
  ) : async Types.UserResult {
    if (caller.isAnonymous()) {
      return #err("Must be authenticated to register");
    };
    // Check if user already exists with this principal
    switch (userStore.get(caller)) {
      case (?_) { return #err("Account already registered for this identity") };
      case null {};
    };
    let hashed = UserLib.hashPassword(password);
    let now = Time.now();
    // Validate email uniqueness
    switch (emailIndex.get(email)) {
      case (?_) { return #err("Email already registered") };
      case null {};
    };
    let user : Types.User = {
      id = caller;
      email = email;
      hashedPassword = hashed;
      fullName = fullName;
      phone = phone;
      role = #User;
      isActive = true;
      createdAt = now;
    };
    UserLib.storeUser(userStore, emailIndex, user);
    #ok(user)
  };

  /// Login with email and password, returns user record
  public shared ({ caller }) func loginUser(
    email : Text,
    password : Text,
  ) : async { #ok : Types.User; #err : Text } {
    let hashed = UserLib.hashPassword(password);
    UserLib.loginUser(userStore, emailIndex, email, hashed)
  };

  /// Get the calling user's profile
  public shared ({ caller }) func getMyProfile() : async { #ok : Types.User; #err : Text } {
    if (caller.isAnonymous()) {
      return #err("Not authenticated");
    };
    switch (UserLib.getUser(userStore, caller)) {
      case null { #err("Profile not found") };
      case (?user) { #ok(user) };
    }
  };

  /// Update the calling user's profile
  public shared ({ caller }) func updateMyProfile(
    fullName : Text,
    phone : Text,
    email : Text,
  ) : async Types.UserResult {
    if (caller.isAnonymous()) {
      return #err("Not authenticated");
    };
    UserLib.updateProfile(userStore, emailIndex, caller, fullName, phone, email)
  };
};
