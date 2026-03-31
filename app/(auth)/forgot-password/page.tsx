"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuthStore } from "@/store/authStore";

export default function ForgotPassword() {
  const { forgotPassword, loading, error, clearError } = useAuthStore();
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (error) clearError();
      await forgotPassword(email);
      setSuccess(true);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-6 py-12">
      <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-10 shadow-xl shadow-slate-200/50 sm:p-12">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Forgot password</h1>
          <p className="text-sm text-slate-500">
            {success ? "Check your email for the reset link." : "Enter your email to receive a password reset link."}
          </p>
        </div>

        <div className="mt-8 space-y-4">
          {error && !success && (
            <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600 border border-red-100 animate-in fade-in slide-in-from-top-1">
              {error}
            </div>
          )}

          {success ? (
            <div className="rounded-xl bg-green-50 p-4 text-sm text-green-700 border border-green-100 animate-in fade-in slide-in-from-top-1 text-center font-medium">
              We've sent a password reset link to {email}. Please check your inbox.
            </div>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email address</label>
                <input
                  id="email"
                  type="email"
                  required
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:bg-white placeholder:text-slate-400"
                  placeholder="jane@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) clearError();
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-blue-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
              >
                {loading ? "Sending link..." : "Send reset link"}
              </button>
            </form>
          )}

          <div className="mt-6 flex justify-center">
            <Link href="/login" className="text-sm font-medium text-slate-900 hover:text-slate-600 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to log in
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
