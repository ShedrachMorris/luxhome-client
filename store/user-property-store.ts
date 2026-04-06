import { create } from "zustand";
import api from "@/api/axios";

interface Property {
  _id: string;
  title: string;
  description: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  status: "pending" | "verified" | "rejected";
  images: { url: string; publicId: string }[];
  features?: string[];
  createdAt: string;
}

interface PropertyState {
  myProperties: Property[];
  loading: boolean;

  fetchMyProperties: () => Promise<void>;
  createProperty: (formData: FormData) => Promise<void>;
  updateProperty: (id: string, formData: FormData) => Promise<void>;
  deleteProperty: (id: string) => Promise<void>;
}

export const usePropertyStore = create<PropertyState>((set, get) => ({
  myProperties: [],
  loading: false,

  fetchMyProperties: async () => {
    set({ loading: true });
    try {
      const res = await api.get("/properties/my-listings");
      set({ myProperties: res.data.properties || [] });
    } catch (err) {
      console.error(err);
    } finally {
      set({ loading: false });
    }
  },

  createProperty: async (formData: FormData) => {
    try {
      const res = await api.post("/properties", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res.data.success) {
        await get().fetchMyProperties();
      }
    } catch (err) {
      console.error(err);
      throw err;
    }
  },

  updateProperty: async (id: string, formData: FormData) => {
    try {
      const res = await api.put(`/properties/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res.data.success) {
        await get().fetchMyProperties();
      }
    } catch (err) {
      console.error(err);
      throw err;
    }
  },

  deleteProperty: async (id: string) => {
    try {
      await api.delete(`/properties/${id}`);
      set((state) => ({
        myProperties: state.myProperties.filter((p) => p._id !== id),
      }));
    } catch (err) {
      console.error(err);
      throw err;
    }
  },
}));
