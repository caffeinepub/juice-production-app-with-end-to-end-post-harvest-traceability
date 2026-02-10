import Map "mo:core/Map";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Int "mo:core/Int";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Initialize the user system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type ID = Text;
  public type Timestamp = Time.Time;

  public type UserProfile = {
    name : Text;
    email : ?Text;
    organization : ?Text;
  };

  public type FacilityType = {
    #farm;
    #processingPlant;
    #warehouse;
    #retailStore;
  };

  public type Facility = {
    id : ID;
    name : Text;
    location : Text;
    facilityType : FacilityType;
    createdBy : Principal;
    createdAt : Timestamp;
  };

  public type HarvestBatch = {
    id : ID;
    cropType : Text;
    quantity : Float;
    harvestedOn : Timestamp;
    facilityId : ID;
    createdBy : Principal;
    createdAt : Timestamp;
  };

  public type ProcessingStep = {
    id : ID;
    stepType : Text;
    inputBatchIds : [ID];
    outputBatchIds : [ID];
    startedAt : Timestamp;
    completedAt : ?Timestamp;
    facilityId : ID;
    createdBy : Principal;
    createdAt : Timestamp;
  };

  public type ProductLot = {
    id : ID;
    productType : Text;
    processingStepId : ID;
    quantity : Float;
    units : Text;
    manufacturedAt : Timestamp;
    facilityId : ID;
    createdBy : Principal;
    createdAt : Timestamp;
  };

  public type TraceEvent = {
    id : ID;
    inputIds : [ID];
    outputIds : [ID];
    eventType : Text;
    timestamp : Timestamp;
    createdBy : Principal;
    createdAt : Timestamp;
  };

  public type TraceabilityDetails = {
    productLot : ProductLot;
    processingStep : ProcessingStep;
    inputBatches : [HarvestBatch];
  };

  // Persistent storage
  let userProfiles = Map.empty<Principal, UserProfile>();
  let facilities = Map.empty<ID, Facility>();
  let harvestBatches = Map.empty<ID, HarvestBatch>();
  let processingSteps = Map.empty<ID, ProcessingStep>();
  let productLots = Map.empty<ID, ProductLot>();
  let traceEvents = Map.empty<ID, TraceEvent>();

  // Unique ID generator
  var idCounter = 0;

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view profiles");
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
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func generateID() : async ID {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can generate IDs");
    };
    idCounter += 1;
    idCounter.toText();
  };

  module Facility {
    public func compareByName(facility1 : Facility, facility2 : Facility) : Order.Order {
      Text.compare(facility1.name, facility2.name);
    };
  };

  public shared ({ caller }) func createFacility(name : Text, location : Text, facilityType : FacilityType) : async ID {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can create facilities");
    };

    let id = idCounter.toText();
    idCounter += 1;

    let facility = {
      id;
      name;
      location;
      facilityType;
      createdBy = caller;
      createdAt = Time.now();
    };

    facilities.add(id, facility);
    id;
  };

  public query ({ caller }) func getFacility(id : ID) : async Facility {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view facilities");
    };
    switch (facilities.get(id)) {
      case (null) { Runtime.trap("Facility not found") };
      case (?facility) { facility };
    };
  };

  public query ({ caller }) func getAllFacilities() : async [Facility] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view facilities");
    };
    facilities.values().toArray().sort(Facility.compareByName);
  };

  module HarvestBatch {
    public func compareByHarvestedOn(batch1 : HarvestBatch, batch2 : HarvestBatch) : Order.Order {
      Int.compare(batch1.harvestedOn, batch2.harvestedOn);
    };
  };

  public shared ({ caller }) func createHarvestBatch(
    cropType : Text,
    quantity : Float,
    harvestedOn : Timestamp,
    facilityId : ID,
  ) : async ID {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can create harvest batches");
    };

    if (not facilities.containsKey(facilityId)) {
      Runtime.trap("Facility does not exist");
    };

    let id = idCounter.toText();
    idCounter += 1;

    let batch = {
      id;
      cropType;
      quantity;
      harvestedOn;
      facilityId;
      createdBy = caller;
      createdAt = Time.now();
    };

    harvestBatches.add(id, batch);
    id;
  };

  public query ({ caller }) func getHarvestBatch(id : ID) : async HarvestBatch {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view harvest batches");
    };
    switch (harvestBatches.get(id)) {
      case (null) { Runtime.trap("Harvest batch not found") };
      case (?batch) { batch };
    };
  };

  public query ({ caller }) func getAllHarvestBatches() : async [HarvestBatch] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view harvest batches");
    };
    harvestBatches.values().toArray().sort(HarvestBatch.compareByHarvestedOn);
  };

  public shared ({ caller }) func createProcessingStep(
    stepType : Text,
    inputBatchIds : [ID],
    outputBatchIds : [ID],
    startedAt : Timestamp,
    facilityId : ID,
  ) : async ID {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can create processing steps");
    };

    if (not facilities.containsKey(facilityId)) {
      Runtime.trap("Facility does not exist");
    };

    let id = idCounter.toText();
    idCounter += 1;

    let step = {
      id;
      stepType;
      inputBatchIds;
      outputBatchIds;
      startedAt;
      completedAt = null;
      facilityId;
      createdBy = caller;
      createdAt = Time.now();
    };

    processingSteps.add(id, step);
    id;
  };

  public query ({ caller }) func getProcessingStep(id : ID) : async ProcessingStep {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view processing steps");
    };
    switch (processingSteps.get(id)) {
      case (null) { Runtime.trap("Processing step not found") };
      case (?step) { step };
    };
  };

  public query ({ caller }) func getAllProcessingSteps() : async [ProcessingStep] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view processing steps");
    };
    processingSteps.values().toArray();
  };

  module ProductLot {
    public func compareByManufacturedAt(lot1 : ProductLot, lot2 : ProductLot) : Order.Order {
      Int.compare(lot1.manufacturedAt, lot2.manufacturedAt);
    };
  };

  public shared ({ caller }) func createProductLot(
    productType : Text,
    processingStepId : ID,
    quantity : Float,
    units : Text,
    manufacturedAt : Timestamp,
    facilityId : ID,
  ) : async ID {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can create product lots");
    };

    if (not facilities.containsKey(facilityId)) {
      Runtime.trap("Facility does not exist");
    };

    let id = idCounter.toText();
    idCounter += 1;

    let lot = {
      id;
      productType;
      processingStepId;
      quantity;
      units;
      manufacturedAt;
      facilityId;
      createdBy = caller;
      createdAt = Time.now();
    };

    productLots.add(id, lot);
    id;
  };

  public query ({ caller }) func getProductLot(id : ID) : async ProductLot {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view product lots");
    };
    switch (productLots.get(id)) {
      case (null) { Runtime.trap("Product lot not found") };
      case (?lot) { lot };
    };
  };

  public query ({ caller }) func getAllProductLots() : async [ProductLot] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view product lots");
    };
    productLots.values().toArray().sort(ProductLot.compareByManufacturedAt);
  };

  public shared ({ caller }) func createTraceEvent(inputIds : [ID], outputIds : [ID], eventType : Text) : async ID {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can create trace events");
    };

    let id = idCounter.toText();
    idCounter += 1;

    let event = {
      id;
      inputIds;
      outputIds;
      eventType;
      timestamp = Time.now();
      createdBy = caller;
      createdAt = Time.now();
    };

    traceEvents.add(id, event);
    id;
  };

  public query ({ caller }) func getTraceEvent(id : ID) : async TraceEvent {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view trace events");
    };
    switch (traceEvents.get(id)) {
      case (null) { Runtime.trap("Trace event not found") };
      case (?event) { event };
    };
  };

  public query ({ caller }) func getAllTraceEvents() : async [TraceEvent] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view trace events");
    };
    traceEvents.values().toArray();
  };

  /// Returns detailed traceability information for a given product lot.
  public query ({ caller }) func traceProductLot(lotId : ID) : async ?TraceabilityDetails {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can trace product lots");
    };
    traceProductLotInternal(lotId);
  };

  /// Public, unrestricted query API for anyone (including anonymous users) to fetch traceability details.
  public query ({ caller }) func getPublicTraceabilityDetails(lotId : ID) : async ?TraceabilityDetails {
    traceProductLotInternal(lotId);
  };

  /// Helper function to actually perform the lot trace logic. Used by both restricted and public endpoints.
  func traceProductLotInternal(lotId : ID) : ?TraceabilityDetails {
    switch (productLots.get(lotId)) {
      case (null) { null };
      case (?productLot) {
        switch (processingSteps.get(productLot.processingStepId)) {
          case (null) { null };
          case (?processingStep) {
            let inputBatches = processingStep.inputBatchIds.values().map(
              func(batchId) { harvestBatches.get(batchId) }
            ).filter(
              func(batchOption) { switch (batchOption) { case (null) { false }; case (_) { true } } }
            ).map(
              func(batchOption) {
                switch (batchOption) {
                  case (null) { Runtime.trap("Unexpected null batch in filter") };
                  case (?batch) { batch };
                };
              }
            ).toArray();
            ?{
              productLot;
              processingStep;
              inputBatches;
            };
          };
        };
      };
    };
  };
};
