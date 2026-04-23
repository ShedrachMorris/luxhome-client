import { create } from "zustand";
import api from "@/api/axios";

interface Property {
  _id: string;
  title: string;
  location: string;
  images: string[];
  price: number;
}

interface Booking {
  _id: string;
  property: Property;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: "pending" | "confirmed" | "cancelled" | "completed";
  createdAt: string;
}

interface BookingState {
  bookings: Booking[];
  loading: boolean;
  error: string | null;
  fetchMyBookings: () => Promise<void>;
  cancelBooking: (bookingId: string) => Promise<void>;
}

export const useBookingStore = create<BookingState>((set, get) => ({
  bookings: [],
  loading: false,
  error: null,

  fetchMyBookings: async () => {
    set({ loading: true, error: null });
    try {
      const response = await api.get("/bookings/my-bookings");
      if (response.data.success) {
        set({ bookings: response.data.bookings });
      }
    } catch (err: any) {
      set({ error: err.response?.data?.message || "Failed to fetch bookings" });
    } finally {
      set({ loading: false });
    }
  },

  cancelBooking: async (bookingId: string) => {
    try {
      const response = await api.patch(`/bookings/${bookingId}/cancel`);
      if (response.data.success) {
        await get().fetchMyBookings();
      }
    } catch (err: any) {
      throw err;
    }
  },
}));
