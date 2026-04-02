import { create } from "zustand";
import adminAxios from "@/api/adminAxios";
import { useAuthStore } from "./admin-auth-store";

interface Property {
  _id: string;
  title: string;
  description: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  status: "pending" | "verified" | "rejected" | "draft";
  images: any[];
  owner: any;
  createdAt: string;
}

interface AdminState {
  properties: Property[];
  stats: {
    totalProperties: number;
    pending: number;
    verified: number;
    rejected: number;
    pendingPercentage: number;
  } | null;

  loading: boolean;
  error: string | null;

  fetchProperties: (params?: {
    status?: string;
    page?: number;
    limit?: number;
    search?: string;
  }) => Promise<void>;
  fetchStats: () => Promise<void>;
  updatePropertyStatus: (
    id: string,
    status: "verified" | "rejected",
    rejectionReason?: string,
  ) => Promise<void>;
  deleteProperty: (id: string) => Promise<void>;
}

export const useAdminPropertyStore = create<AdminState>((set, get) => ({
  properties: [],
  stats: null,
  loading: false,
  error: null,

  fetchProperties: async (params = {}) => {
    set({ loading: true, error: null });

    try {
      const { status, page = 1, limit = 10, search } = params;

      const queryParams = new URLSearchParams();
      if (status) queryParams.append("status", status);
      if (search) queryParams.append("search", search);
      queryParams.append("page", page.toString());
      queryParams.append("limit", limit.toString());

      const response = await adminAxios.get(
        `/admin/properties?${queryParams.toString()}`,
      );

      if (response.data.success) {
        set({
          properties: response.data.data || response.data.properties || [],
        });
      }
    } catch (err: any) {
      const message =
        err.response?.data?.message || "Failed to fetch properties";
      set({ error: message });
      console.error("Fetch properties error:", err);
    } finally {
      set({ loading: false });
    }
  },

  fetchStats: async () => {
    set({ loading: true, error: null });

    try {
      const response = await adminAxios.get("/admin/properties/stats");

      if (response.data.success) {
        set({ stats: response.data.data });
      }
    } catch (err: any) {
      set({ error: err.response?.data?.message || "Failed to fetch stats" });
    } finally {
      set({ loading: false });
    }
  },

  updatePropertyStatus: async (
    id: string,
    status: "verified" | "rejected",
    rejectionReason?: string,
  ) => {
    try {
      const response = await adminAxios.patch(
        `/admin/properties/${id}/status`,
        {
          status,
          ...(status === "rejected" && { rejectionReason }),
        },
      );

      if (response.data.success) {
        await get().fetchProperties();
        await get().fetchStats();
      }
    } catch (err: any) {
      console.error("Update status error:", err);
      throw err;
    }
  },

  deleteProperty: async (id: string) => {
    try {
      const response = await adminAxios.delete(`/admin/properties/${id}`);

      if (response.data.success) {
        await get().fetchProperties();
        await get().fetchStats();
      }
    } catch (err: any) {
      console.error("Delete property error:", err);
      throw err;
    }
  },
}));
