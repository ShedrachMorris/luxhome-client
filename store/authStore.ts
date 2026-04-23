import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  User,
  LoginRequest,
  RegisterRequest,
  VerifyRequest,
  SetRoleRequest,
  CompleteProfileRequest,
} from "@/types/auth";
import * as authApi from "@/api/auth";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  onboardingToken: string | null;
  loading: boolean;
  error: string | null;
  step: number;
  email: string | null;

  setStep: (step: number) => void;
  setUser: (user: User) => void;
  login: (data: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  verify: (data: VerifyRequest) => Promise<void>;
  setRole: (data: SetRoleRequest) => Promise<void>;
  completeProfile: (data: CompleteProfileRequest) => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  resetPassword: (data: any) => Promise<void>;
  applyToBeHost: () => Promise<void>;
  fetchMe: () => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      onboardingToken: null,
      loading: false,
      error: null,
      step: 1,
      email: null,

      setStep: (step) => set({ step }),
      setUser: (newUser) => set({ user: newUser }),
      clearError: () => set({ error: null }),

      login: async (data) => {
        set({ loading: true, error: null });
        try {
          const res = await authApi.login(data);
          set({
            user: res.user,
            accessToken: res.accessToken,
            loading: false,
            step: 1,
          });
        } catch (err: any) {
          set({
            error: err.response?.data?.message || "Login failed",
            loading: false,
          });
          throw err;
        }
      },

      register: async (data) => {
        set({ loading: true, error: null });
        try {
          await authApi.register(data);
          set({
            email: data.email,
            step: 2,
            loading: false,
          });
        } catch (err: any) {
          set({
            error: err.response?.data?.message || "Registration failed",
            loading: false,
          });
          throw err;
        }
      },

      verify: async (data) => {
        set({ loading: true, error: null });
        try {
          const res = await authApi.verifyEmail(data);
          set({
            onboardingToken: res.onboardingToken,
            step: 3,
            loading: false,
          });
        } catch (err: any) {
          set({
            error: err.response?.data?.message || "Verification failed",
            loading: false,
          });
          throw err;
        }
      },

      setRole: async (data) => {
        set({ loading: true, error: null });
        const token = get().onboardingToken;
        if (!token) throw new Error("No onboarding token");
        try {
          await authApi.setRole(data, token);
          set({ step: 4, loading: false });
        } catch (err: any) {
          set({
            error: err.response?.data?.message || "Failed to set role",
            loading: false,
          });
          throw err;
        }
      },

      completeProfile: async (data) => {
        set({ loading: true, error: null });
        const token = get().onboardingToken;
        if (!token) throw new Error("No onboarding token");
        try {
          const res = await authApi.completeProfile(data, token);
          set({
            user: res.user,
            accessToken: res.accessToken,
            onboardingToken: null,
            step: 1,
            loading: false,
          });
        } catch (err: any) {
          set({
            error: err.response?.data?.message || "Profile completion failed",
            loading: false,
          });
          throw err;
        }
      },

      forgotPassword: async (email: string) => {
        set({ loading: true, error: null });
        try {
          await authApi.forgotPassword(email);
          set({ loading: false });
        } catch (err: any) {
          set({
            error: err.response?.data?.message || "Failed to send reset email",
            loading: false,
          });
          throw err;
        }
      },

      resetPassword: async (data: any) => {
        set({ loading: true, error: null });
        try {
          await authApi.resetPassword(data);
          set({ loading: false });
        } catch (err: any) {
          set({
            error: err.response?.data?.message || "Failed to reset password",
            loading: false,
          });
          throw err;
        }
      },
      applyToBeHost: async () => {
        set({ loading: true, error: null });
        try {
          const res = await authApi.applyToBeHost();
          const currentUser = get().user;
          if (currentUser) {
            set({
              user: {
                ...currentUser,
                hostApplicationStatus: res.data.hostApplicationStatus,
              },
            });
          }
          set({ loading: false });
        } catch (err: any) {
          set({
            error: err.response?.data?.message || "Application failed",
            loading: false,
          });
          throw err;
        }
      },
      fetchMe: async () => {
        try {
          const res = await authApi.getMe();
          if (res.success) {
            set({ user: res.data || res.user });
          }
        } catch (err: any) {
          console.error("Fetch me error:", err);
          // If 401, maybe logout? But for now just log it
          if (err.response?.status === 401) {
            get().logout();
          }
        }
      },
      logout: () => {
        if (typeof window !== "undefined") {
          localStorage.removeItem("luxhome-auth");
        }
        set({
          user: null,
          accessToken: null,
          onboardingToken: null,
          step: 1,
          email: null,
        });
      },
    }),
    {
      name: "luxhome-auth",
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        onboardingToken: state.onboardingToken,
        step: state.step,
        email: state.email,
      }),
    },
  ),
);
