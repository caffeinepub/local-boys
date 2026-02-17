import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface LineItem {
    itemId: bigint;
    quantity: bigint;
    priceCents: bigint;
}
export interface Item {
    id: bigint;
    name: string;
    description: string;
    imageUrl: string;
    category: string;
    priceCents: bigint;
}
export interface GetOrder {
    id: bigint;
    status: string;
    lineItems: Array<OrderLineItem>;
    deliveryAddress: string;
    userId: string;
    createdAt: Time;
    totalCents: bigint;
}
export interface OrderLineItem {
    itemId: bigint;
    quantity: bigint;
    priceCents: bigint;
}
export interface backendInterface {
    addItem(name: string, description: string, priceCents: bigint, imageUrl: string, category: string): Promise<void>;
    getItem(id: bigint): Promise<Item | null>;
    getOrder(id: bigint): Promise<GetOrder>;
    getUserOrders(userId: string): Promise<Array<GetOrder>>;
    listItems(): Promise<Array<Item>>;
    placeOrder(lineItems: Array<LineItem>, deliveryAddress: string): Promise<GetOrder>;
}
