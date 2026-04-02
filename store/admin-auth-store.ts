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
        Cookies.set("token", token, {
          expires: 7,
          secure: true,
          sameSite: "strict",
        });
        set({
          user: userData,
          token,
          isAuthenticated: true,
        });
      },

      logout: () => {
        Cookies.remove("token");
        set({ user: null, token: null, isAuthenticated: false });
      },

      setUser: (user) => set({ user }),

      // New: Fetch latest user data from backend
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
          // Optional: logout on token failure
          // get().logout();
        }
      },
    }),
    {
      name: "luxhomes-auth-storage",
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.isHydrated = true;
        }
      },
    },
  ),
);
