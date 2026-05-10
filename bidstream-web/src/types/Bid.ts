import { User } from "./User";

export interface Bid {
  id: number;
  name: string;
  currentPrice: number;
  endDateTime: Date;
  UserId: number;
  status: "draft" | "published";
}

export type BidStatus = "ongoing" | "completed";

export interface BidHistory {
  refunded: boolean;
  id: number;
  UserId: number;
  BidId: number;
  amount: number;
  updatedAt: Date;
  createdAt: Date;
}

export interface OfferResponse {
  bid: Bid;
  bidHistory: BidHistory;
  user: User;
}
