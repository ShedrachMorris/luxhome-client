"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function Login() {
  const { login, loading, error, clearError, accessToken } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  useEffect(() => {
    if (accessToken) {
      router.push("/");
    }
  }, [accessToken, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(formData);
      toast.success("Welcome Back", {
        description: "You have successfully logged in.",
      });
    } catch (err: any) {
      toast.error("Login Failed", {
        description:
          err.response?.data?.message || "Invalid username or password.",
      });
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-6 py-12">
      <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-10 shadow-xl shadow-slate-200/50 sm:p-12">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            Welcome back
          </h1>
          <p className="text-sm text-slate-500">Log in to continue.</p>
        </div>

        <div className="mt-8 space-y-4">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="username"
                className="block text-sm font-medium text-slate-700"
              >
                Email/Username
              </label>
              <input
                id="username"
                type="text"
                required
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:bg-white placeholder:text-slate-400"
                placeholder="Enter your email or username"
                value={formData.username}
                onChange={(e) => {
                  setFormData({ ...formData, username: e.target.value });
                  if (error) clearError();
                }}
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-700"
              >
                Password
              </label>
              <div className="relative mt-2">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 pr-11 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:bg-white placeholder:text-slate-400"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => {
                    setFormData({ ...formData, password: e.target.value });
                    if (error) clearError();
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600 transition"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.75}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-5 0-9-4-9-7a9.77 9.77 0 012.168-3.568M6.343 6.343A9.97 9.97 0 0112 5c5 0 9 4 9 7a9.77 9.77 0 01-2.168 3.568M15 12a3 3 0 01-4.243 4.243M9 9l6 6M3 3l18 18"
                      />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.75}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
                />
                Remember me
              </label>
              <Link
                href="/forgot-password"
                className="text-sm font-medium text-slate-900 hover:text-slate-600"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-blue-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? "Logging in..." : "Log in"}
            </button>
          </form>

          <div className="relative my-8 flex items-center">
            <span className="absolute inset-x-0 h-px bg-slate-200" />
            <span className="relative mx-auto bg-white px-4 text-sm text-slate-500">
              Or
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                <path
                  d="M21.35 11.1h-9.28v2.95h5.32c-.23 1.32-1.03 2.44-2.2 3.18v2.64h3.56c2.08-1.92 3.29-4.72 3.29-8.33 0-.72-.06-1.42-.15-2.1Z"
                  fill="#4285F4"
                />
                <path
                  d="M12.07 22c2.96 0 5.45-.98 7.26-2.66l-3.56-2.64c-.99.66-2.25 1.06-3.7 1.06-2.84 0-5.24-1.91-6.10-4.49H2.25v2.82C4.98 19.93 8.29 22 12.07 22Z"
                  fill="#34A853"
                />
                <path
                  d="M5.97 13.27a7.38 7.38 0 0 1-.40-2.34 7.40 7.40 0 0 1 .40-2.34V5.77H2.25A10.96 10.96 0 0 0 1 11.93c0 1.81.44 3.51 1.25 5.03l3.72-3.69Z"
                  fill="#FBBC05"
                />
                <path
                  d="M12.07 4.5c1.61 0 3.06.55 4.20 1.62l3.14-3.15C17.50 1.23 15.01.25 12.07.25 8.29.25 4.98 2.32 2.25 5.77l3.72 2.78c.86-2.58 3.26-4.49 6.10-4.49Z"
                  fill="#EA4335"
                />
              </svg>
              Google
            </button>
            <button className="flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                <path
                  d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.10 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.796.143v3.24l-1.918.001c-1.503 0-1.795.715-1.795 1.763v2.31h3.587l-.467 3.622h-3.12V24h6.116C23.407 24 24 23.407 24 22.676V1.325C24 .593 23.407 0 22.675 0Z"
                  fill="#1877F2"
                />
              </svg>
              Facebook
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Don't have an account?{" "}
          <Link
            href="/signup"
            className="font-medium text-slate-900 hover:text-slate-700"
          >
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}
