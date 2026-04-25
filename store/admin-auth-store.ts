import adminAxios from "@/api/adminAxios";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import Cookies from "js-cookie";

interface User {
  id: string;
  username: string;
  email: string;
  role: "admin" | "host" | "renter";
  displayName?: string;
  businessName?: string;
  phone?: string;
  avatar?: string;
  isVerified: boolean;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isHydrated: boolean;

  login: (userData: User, token: string) => void;
  logout: () => void;
  setUser: (user: User) => void;
  fetchCurrentUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isHydrated: false,

      login: (userData, token) => {
        Cookies.set("admin_token", token, {
          expires: 7,
          secure: process.env.NODE_ENV === "production",
          sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax",
          path: "/",
        });
        set({
          user: userData,
          token,
          isAuthenticated: true,
        });
      },

      logout: () => {
        Cookies.remove("admin_token", { path: "/" });
        set({ user: null, token: null, isAuthenticated: false });
      },

      setUser: (user) => set({ user }),

      fetchCurrentUser: async () => {
        const { token } = get();
        if (!token) return;

        try {
          const response = await adminAxios.get("/auth/me");

          if (response.data.success) {
            set({ user: response.data.user });
          }
        } catch (error) {
          console.error("Failed to fetch current user", error);
        }
      },
    }),
    {
      name: "luxhomes-auth-storage",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.isHydrated = true;
        }
      },
    },
  ),
);
