import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface backendInterface {
    authenticateUser(_principal: Principal, _credentials: string): Promise<boolean>;
    manageSubscription(_userId: Principal, _action: string): Promise<boolean>;
    submitContactForm(name: string, email: string, message: string, timestamp: bigint): Promise<boolean>;
}
