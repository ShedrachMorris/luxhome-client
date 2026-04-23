import { create } from "zustand";
import adminAxios from "@/api/adminAxios";

interface User {
  _id: string;
  username: string;
  email: string;
  role: "renter" | "host" | "admin" | null;
  hostApplicationStatus?: "none" | "pending" | "approved" | "rejected";
  displayName?: string;
  businessName?: string;
  phone?: string;
  avatar?: string;
  isVerified: boolean;
  createdAt: string;
}

interface AdminUserState {
  users: User[];
  loading: boolean;
  error: string | null;

  fetchUsers: (params?: {
    role?: string;
    search?: string;
    hostApplicationStatus?: string;
    page?: number;
    limit?: number;
  }) => Promise<void>;
  updateUserRole: (
    userId: string,
    role: "renter" | "host" | "admin",
  ) => Promise<void>;
  rejectHostApplication: (userId: string) => Promise<void>;
  toggleVerification: (userId: string) => Promise<void>;
  deleteUser: (userId: string) => Promise<void>;
}

export const useAdminUserStore = create<AdminUserState>((set, get) => ({
  users: [],
  loading: false,
  error: null,

  fetchUsers: async (params = {}) => {
    set({ loading: true, error: null });

    try {
      const {
        role,
        search,
        hostApplicationStatus,
        page = 1,
        limit = 20,
      } = params;

      const queryParams = new URLSearchParams();
      if (role) queryParams.append("role", role);
      if (search) queryParams.append("search", search);
      if (hostApplicationStatus)
        queryParams.append("hostApplicationStatus", hostApplicationStatus);
      queryParams.append("page", page.toString());
      queryParams.append("limit", limit.toString());

      const response = await adminAxios.get(
        `/admin/users?${queryParams.toString()}`,
      );

      if (response.data.success) {
        set({ users: response.data.data || response.data.users || [] });
      }
    } catch (err: any) {
      const message = err.response?.data?.message || "Failed to fetch users";
      set({ error: message });
    } finally {
      set({ loading: false });
    }
  },

  updateUserRole: async (userId: string, role: "renter" | "host" | "admin") => {
    try {
      await adminAxios.patch(`/admin/users/${userId}/role`, { role });
      await get().fetchUsers();
    } catch (err: any) {
      console.error("Update role error:", err);
      throw err;
    }
  },

  rejectHostApplication: async (userId: string) => {
    try {
      await adminAxios.patch(`/admin/users/${userId}/reject-host`);
      await get().fetchUsers();
    } catch (err: any) {
      console.error("Reject application error:", err);
      throw err;
    }
  },

  toggleVerification: async (userId: string) => {
    try {
      await adminAxios.patch(`/admin/users/${userId}/verify`);
      await get().fetchUsers();
    } catch (err: any) {
      console.error("Toggle verification error:", err);
      throw err;
    }
  },

  deleteUser: async (userId: string) => {
    if (
      !confirm(
        "Delete this user and all their properties? This action cannot be undone.",
      )
    )
      return;

    try {
      await adminAxios.delete(`/admin/users/${userId}`);
      await get().fetchUsers();
    } catch (err: any) {
      console.error("Delete user error:", err);
      throw err;
    }
  },
}));
