export interface CustomerData {
  accountNumber: string;
  customerName: string;
  status: string;
  lastSeen: string;
}

export interface ServiceRequest {
  id: string;
  type: string;
  status: string;
}

export interface LockerDetails {
  lockerNumber: string;
  branch: string;
}

export interface TravelCard {
  cardNumber: string;
  expiry: string;
}
