"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { AuthInput } from "@/components/ui/input";
import { AdminLabel } from "@/components/ui/label";
import { useAuthStore } from "@/store/admin-auth-store";
import adminAxios from "@/api/adminAxios";

export default function page() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();
  const { login, fetchCurrentUser } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await adminAxios.post("/auth/login", {
        email: identifier.trim(), // ← Send as email (backend now supports it)
        password: password.trim(),
      });

      const { data } = response;

      if (data.success) {
        const token = data.accessToken || data.token;
        const userData = data.user;

        login(userData, token); // from zustand
        await fetchCurrentUser(); // optional

        router.push("/admin/overview");
        router.refresh();
      }
    } catch (err: any) {
      const message =
        err.response?.data?.message ||
        "Login failed. Please check your credentials.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex justify-center items-center h-screen bg-gray-200">
      <form
        onSubmit={handleSubmit}
        className="max-w-[400px] p-[24px] rounded-[16px] bg-white space-y-[24px]"
      >
        <div className="space-y-[4px]">
          <p className="font-[800] text-[36px] text-primary-color leading-[125%]">
            Welcome Back to Luxhomes 🤘🏾!
          </p>
          <p className="font-[300] text-[14px] text-[#546881]">
            Sign in to access the admin dashboard
          </p>
        </div>

        <div className="space-y-[16px]">
          <div className="space-y-[4px]">
            <AdminLabel>Username or Email</AdminLabel>
            <AuthInput
              type="text"
              placeholder="admin@luxhomes.com"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
            />
          </div>

          <div className="space-y-[4px]">
            <AdminLabel>Password</AdminLabel>
            <AuthInput
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>

        {error && <p className="text-red-600 text-sm text-center">{error}</p>}

        <Button
          type="submit"
          variant="adminauthBtn"
          size="adminauthBtn"
          disabled={loading}
          className="w-full"
        >
          {loading ? "Logging in..." : "Login"}
        </Button>
      </form>
    </div>
  );
}
