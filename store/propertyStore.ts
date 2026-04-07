import { create } from "zustand";
import { Property } from "@/types/property";
import { getProperties } from "@/api/property";

interface PropertyState {
  properties: Property[];

  count: number;

  loading: boolean;

  error: string | null;

  fetchProperties: () => Promise<void>;
}

export const usePropertyStore = create<PropertyState>((set) => ({
  properties: [],

  count: 0,

  loading: false,

  error: null,

  fetchProperties: async () => {
    set({ loading: true, error: null });

    try {
      const response = await getProperties();

      set({
        properties: response.properties || [],

        loading: false,
      });
    } catch (error: any) {
      set({
        error: error.response?.data?.message || "Failed to fetch properties",

        loading: false,
      });
    }
  },
}));
