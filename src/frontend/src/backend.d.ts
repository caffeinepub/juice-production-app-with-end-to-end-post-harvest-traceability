import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type ID = string;
export type Timestamp = bigint;
export interface HarvestBatch {
    id: ID;
    createdAt: Timestamp;
    createdBy: Principal;
    facilityId: ID;
    quantity: number;
    cropType: string;
    harvestedOn: Timestamp;
}
export interface TraceEvent {
    id: ID;
    createdAt: Timestamp;
    createdBy: Principal;
    timestamp: Timestamp;
    inputIds: Array<ID>;
    outputIds: Array<ID>;
    eventType: string;
}
export interface TraceStep {
    stepId: ID;
    stepType: string;
    timestamp: Timestamp;
    associatedRecordId: ID;
}
export interface ProductLot {
    id: ID;
    processingStepId: ID;
    createdAt: Timestamp;
    createdBy: Principal;
    productType: string;
    units: string;
    manufacturedAt: Timestamp;
    facilityId: ID;
    quantity: number;
}
export interface ProcessingStep {
    id: ID;
    completedAt?: Timestamp;
    startedAt: Timestamp;
    outputBatchIds: Array<ID>;
    createdAt: Timestamp;
    createdBy: Principal;
    stepType: string;
    facilityId: ID;
    inputBatchIds: Array<ID>;
}
export interface Facility {
    id: ID;
    name: string;
    createdAt: Timestamp;
    createdBy: Principal;
    facilityType: FacilityType;
    location: string;
}
export interface UserProfile {
    name: string;
    email?: string;
    organization?: string;
}
export interface TraceabilityDetails {
    processingFacility: Facility;
    productLot: ProductLot;
    inputBatches: Array<HarvestBatch>;
    processingStep: ProcessingStep;
}
export enum FacilityType {
    farm = "farm",
    processingPlant = "processingPlant",
    warehouse = "warehouse",
    retailStore = "retailStore"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createFacility(name: string, location: string, facilityType: FacilityType): Promise<ID>;
    createHarvestBatch(cropType: string, quantity: number, harvestedOn: Timestamp, facilityId: ID): Promise<ID>;
    createProcessingStep(stepType: string, inputBatchIds: Array<ID>, outputBatchIds: Array<ID>, startedAt: Timestamp, facilityId: ID): Promise<ID>;
    createProductLot(productType: string, processingStepId: ID, quantity: number, units: string, manufacturedAt: Timestamp, facilityId: ID): Promise<ID>;
    createTraceEvent(inputIds: Array<ID>, outputIds: Array<ID>, eventType: string): Promise<ID>;
    generateID(): Promise<ID>;
    getAllFacilities(): Promise<Array<Facility>>;
    getAllHarvestBatches(): Promise<Array<HarvestBatch>>;
    getAllProcessingSteps(): Promise<Array<ProcessingStep>>;
    getAllProductLots(): Promise<Array<ProductLot>>;
    getAllTraceChains(): Promise<Array<TraceStep>>;
    getAllTraceEvents(): Promise<Array<TraceEvent>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getFacility(id: ID): Promise<Facility>;
    getHarvestBatch(id: ID): Promise<HarvestBatch>;
    getHarvestBatchTrace(harvestBatchId: ID): Promise<Array<TraceStep>>;
    getProcessingStep(id: ID): Promise<ProcessingStep>;
    getProductLot(id: ID): Promise<ProductLot>;
    /**
     * / Public, unrestricted query API for anyone (including anonymous users) to fetch traceability details.
     */
    getPublicTraceabilityDetails(lotId: ID): Promise<TraceabilityDetails | null>;
    getTraceChain(productLotId: ID): Promise<Array<TraceStep> | null>;
    getTraceEvent(id: ID): Promise<TraceEvent>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    /**
     * / Returns detailed traceability information for a given product lot.
     */
    traceProductLot(lotId: ID): Promise<TraceabilityDetails | null>;
}
