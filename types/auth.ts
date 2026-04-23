export interface User {
  id: string;
  username: string;
  email: string;
  role?: "renter" | "host" | null;
  displayName?: string;
  businessName?: string;
  phone?: string;
  avatar?: string;
  hostApplicationStatus?: "none" | "pending" | "approved" | "rejected";
  isVerified: boolean;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password?: string;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  userId: string;
}

export interface VerifyRequest {
  email: string;
  code: string;
}

export interface VerifyResponse {
  success: boolean;
  message: string;
  onboardingToken: string;
  user: Partial<User>;
}

export interface SetRoleRequest {
  role: "renter" | "host";
}

export interface CompleteProfileRequest {
  displayName?: string;
  businessName?: string;
  phone?: string;
  avatar?: File;
}

export interface LoginRequest {
  username: string;
  password?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  accessToken: string;
  user: User;
}
