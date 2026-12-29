export const SHIPMENT_STATUSES = [
  "Unassigned",
  "Out for Delivery",
  "Delivered",
  "Failed",
] as const;
export const PRIORITIES = ["Standard", "Express", "Fragile"] as const;

export type ShipmentStatus = (typeof SHIPMENT_STATUSES)[number];
export type Priority = (typeof PRIORITIES)[number];

export interface ManifestItem {
  id: number;
  title: string;
  quantity: number;
  price: number;
  subtotal: number;
}

export interface Recipient {
  userId: number;
  firstName: string;
  lastName: string;
  phone: string;
  company: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface Shipment {
  trackingId: string;
  cartId: number;
  recipient: Recipient;
  address: Address;
  items: ManifestItem[];
  codAmount: number;
  assignedDriverId: string | null;
  routeOrder: number; // 0 while unassigned, 1..n in a driver's route
  status: ShipmentStatus;
  priority: Priority;
  driverNote: string;
}
