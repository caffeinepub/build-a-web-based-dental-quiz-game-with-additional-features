import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Type
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Quiz Types
  type Question = {
    prompt : Text;
    options : [Text];
    correctAnswerIndex : Nat;
  };

  type QuizAttempt = {
    score : Nat;
    timestamp : Int; // Nanoseconds since epoch
  };

  type DentalQuizState = {
    questions : [Question];
    attempts : Map.Map<Principal, List.List<QuizAttempt>>;
    leaderboard : List.List<(Principal, Nat)>;
  };

  var state : ?DentalQuizState = null;

  // Admin-only: Initialize quiz questions
  public shared ({ caller }) func initQuiz(questions : [Question]) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can initialize the quiz");
    };

    switch (state) {
      case (null) {
        state := ?{
          questions;
          attempts = Map.empty<Principal, List.List<QuizAttempt>>();
          leaderboard = List.empty<(Principal, Nat)>();
        };
      };
      case (?_) { 
        // Already initialized, do nothing
        ();
      };
    };
  };

  // Public: Anyone can view questions (including guests)
  public query ({ caller }) func getQuestions() : async [Question] {
    switch (state) {
      case (null) { [] };
      case (?s) { s.questions };
    };
  };

  // User-only: Only authenticated users can persist attempts
  public shared ({ caller }) func recordAttempt(score : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can save quiz attempts");
    };

    switch (state) {
      case (null) { () };
      case (?s) {
        let attempt : QuizAttempt = {
          score;
          timestamp = Time.now();
        };

        // Update attempts
        switch (s.attempts.get(caller)) {
          case (null) {
            let newAttemptList = List.fromArray<QuizAttempt>([attempt]);
            s.attempts.add(caller, newAttemptList);
          };
          case (?existingAttempts) {
            existingAttempts.add(attempt);
          };
        };

        // Update leaderboard
        let newLeaderboardEntry = (caller, score);
        let leaderboardCopy = s.leaderboard.clone();
        leaderboardCopy.add(newLeaderboardEntry);

        state := ?{
          questions = s.questions;
          attempts = s.attempts;
          leaderboard = leaderboardCopy;
        };
      };
    };
  };

  // Restricted: Users can view their own attempts, admins can view any user's attempts
  public query ({ caller }) func getUserAttempts(user : Principal) : async [QuizAttempt] {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own attempts unless you are an admin");
    };

    switch (state) {
      case (null) { [] };
      case (?s) {
        switch (s.attempts.get(user)) {
          case (null) { [] };
          case (?attempts) {
            attempts.toArray();
          };
        };
      };
    };
  };

  // Public: Anyone can view the leaderboard (including guests)
  public query ({ caller }) func getLeaderboard() : async [(Principal, Nat)] {
    switch (state) {
      case (null) { [] };
      case (?s) {
        s.leaderboard.toArray();
      };
    };
  };
};
