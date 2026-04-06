"use client";

import Link from "next/link";
import { useState, Suspense } from "react";
import { useAuthStore } from "@/store/authStore";
import { useRouter, useSearchParams } from "next/navigation";

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const { resetPassword, loading, error, clearError } = useAuthStore();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [success, setSuccess] = useState(false);
  const [localError, setLocalError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError("");
    clearError();

    if (!token) {
      setLocalError("Invalid or missing reset token.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setLocalError("Passwords do not match.");
      return;
    }

    if (newPassword.length < 6) {
      setLocalError("Password must be at least 6 characters.");
      return;
    }

    try {
      await resetPassword({ token, newPassword });
      setSuccess(true);
    } catch (err) {
      console.error(err);
    }
  };

  const currentError = localError || error;

  return (
    <>
      {currentError && !success && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600 border border-red-100 animate-in fade-in slide-in-from-top-1">
          {currentError}
        </div>
      )}

      {success ? (
        <div className="space-y-6">
          <div className="rounded-xl bg-green-50 p-4 text-sm text-green-700 border border-green-100 text-center font-medium">
            Your password has been successfully reset!
          </div>
          <Link
            href="/login"
            className="flex w-full items-center justify-center rounded-2xl bg-blue-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-900"
          >
            Log in with new password
          </Link>
        </div>
      ) : (
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="newPassword"
              className="block text-sm font-medium text-slate-700"
            >
              New Password
            </label>
            <div className="relative mt-2">
              <input
                id="newPassword"
                type={showPassword ? "text" : "password"}
                required
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 pr-11 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:bg-white placeholder:text-slate-400"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  if (localError) setLocalError("");
                  if (error) clearError();
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600 transition"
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

          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-slate-700"
            >
              Confirm Password
            </label>
            <div className="relative mt-2">
              <input
                id="confirmPassword"
                type={showPassword ? "text" : "password"}
                required
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 pr-11 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:bg-white placeholder:text-slate-400"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (localError) setLocalError("");
                  if (error) clearError();
                }}
              />
            </div>
          </div>

          {!token && (
            <p className="text-red-500 text-sm">
              Missing reset token in URL parameters.
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !token}
            className="w-full rounded-2xl bg-blue-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:opacity-50 flex items-center justify-center gap-2 mt-4"
          >
            {loading ? "Resetting..." : "Reset password"}
          </button>
        </form>
      )}
    </>
  );
}

export default function ResetPassword() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-6 py-12">
      <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-10 shadow-xl shadow-slate-200/50 sm:p-12">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            Reset password
          </h1>
          <p className="text-sm text-slate-500">
            Please enter your new password below.
          </p>
        </div>

        <div className="mt-8 space-y-4">
          <Suspense
            fallback={
              <div className="text-sm text-slate-500 text-center">
                Loading form...
              </div>
            }
          >
            <ResetPasswordForm />
          </Suspense>

          <div className="mt-6 flex justify-center">
            <Link
              href="/login"
              className="text-sm font-medium text-slate-900 hover:text-slate-600 flex items-center gap-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Back to log in
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
