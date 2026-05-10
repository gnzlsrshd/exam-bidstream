import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { Bid, BidStatus, OfferResponse } from "../types/Bid";
import { axiosInstance } from "../utils/axiosInstance";
import { ApiError } from "../types/types";
import { AxiosError } from "axios";
import { useAuth } from "./user";

interface BidState {
  bidList?: Bid[];
  fetchBidError?: ApiError[];
}

interface BidActions {
  fetchBid: (status: BidStatus) => Promise<void>;
  updateListBid: (bid: Bid) => void;
  deleteListBid: (bid: Bid) => void;
  updateBid: (bid: Partial<Bid> & { id: number }) => Promise<void>;
  deleteBid: (bid: Partial<Bid> & { id: number }) => Promise<void>;
  bidOffer: (offer: { id: number; amount: number }) => Promise<void>;
}

export const useBid = create<BidState & BidActions>()(
  devtools(
    persist(
      (set, get) => ({
        fetchBid: async (status) => {
          set({ fetchBidError: undefined });
          try {
            const { data } = await axiosInstance<Bid[]>("/api/bids", {
              params: { status },
            });
            set({ bidList: data });
          } catch (err) {
            set({
              fetchBidError: (err as AxiosError)?.response?.data as ApiError[],
            });
          }
        },
        updateListBid: (bid) => {
          const cBid = get().bidList?.find((e) => e.id === bid.id);
          if (bid.status === "published" && !cBid) {
            set((state) => ({ bidList: [...(state.bidList || []), bid] }));
          }
          if (
            bid.status === "draft" &&
            cBid &&
            cBid.UserId !== useAuth.getState().user?.id
          ) {
            get().deleteListBid(bid);
          }
          set((state) => ({
            bidList: state.bidList?.map((e) => {
              if (e.id === bid.id) return bid;
              return e;
            }),
          }));
        },
        deleteListBid: (bid) => {
          set((state) => ({
            bidList: state.bidList?.filter((e) => {
              if (e.id === bid.id) return false;
              return true;
            }),
          }));
        },
        updateBid: async ({ id, ...bid }) => {
          const { data } = await axiosInstance<Bid>({
            url: `/api/bids/${id}`,
            method: "PUT",
            data: bid,
          });
          get().updateListBid(data);
        },
        deleteBid: async ({ id }) => {
          await axiosInstance({
            url: `/api/bids/${id}`,
            method: "DELETE",
          });
          get().deleteListBid({ id } as Bid);
        },
        bidOffer: async ({ id, amount }) => {
          const { data } = await axiosInstance<OfferResponse>({
            url: `/api/bid/offer/${id}`,
            method: "POST",
            data: { amount },
          });
          useAuth.setState({ user: data.user });
          get().updateListBid(data.bid);
        },
      }),
      {
        name: "bidstream-bids",
      }
    )
  )
);
