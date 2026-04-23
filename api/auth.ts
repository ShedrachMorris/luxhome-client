import api from "./axios";
import {
  RegisterRequest,
  RegisterResponse,
  VerifyRequest,
  VerifyResponse,
  SetRoleRequest,
  CompleteProfileRequest,
  LoginRequest,
  AuthResponse,
} from "@/types/auth";

export const register = async (
  data: RegisterRequest,
): Promise<RegisterResponse> => {
  const response = await api.post("/auth/register", data);
  return response.data;
};

export const verifyEmail = async (
  data: VerifyRequest,
): Promise<VerifyResponse> => {
  const response = await api.post("/auth/verify-2fa", data);
  return response.data;
};

export const setRole = async (
  data: SetRoleRequest,
  token: string,
): Promise<any> => {
  const response = await api.post("/auth/set-role", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const completeProfile = async (
  data: CompleteProfileRequest,
  token: string,
): Promise<AuthResponse> => {
  const formData = new FormData();
  if (data.displayName) formData.append("displayName", data.displayName);
  if (data.businessName) formData.append("businessName", data.businessName);
  if (data.phone) formData.append("phone", data.phone);
  if (data.avatar) formData.append("avatar", data.avatar);

  const response = await api.post("/auth/complete-profile", formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export const login = async (data: LoginRequest): Promise<AuthResponse> => {
  const response = await api.post("/auth/login", data);
  return response.data;
};

export const forgotPassword = async (email: string): Promise<any> => {
  const response = await api.post("/auth/forgot-password", { email });
  return response.data;
};

export const resetPassword = async (data: any): Promise<any> => {
  const response = await api.post("/auth/reset-password", data);
  return response.data;
};

export const applyToBeHost = async (): Promise<any> => {
  const response = await api.post("/users/apply-host");
  return response.data;
};

export const getMe = async (): Promise<any> => {
  const response = await api.get("/users/me");
  return response.data;
};
