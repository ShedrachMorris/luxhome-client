"use client";

import { useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { toast } from "sonner";

export default function Verify() {
  const { verify, email, loading, error, clearError, setStep } = useAuthStore();
  const [code, setCode] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      await verify({ email, code: code.trim() });
      toast.success("Email Verified", {
        description: "Welcome to LuxHomes! Your account is now verified.",
      });
    } catch (err: any) {
      toast.error("Verification Failed", {
        description: err.response?.data?.message || "The code you entered is invalid or expired.",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Verify email</h1>
        <p className="text-sm text-slate-500">
          We've sent a 6-digit code to <span className="font-semibold text-slate-900">{email}</span>.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="code" className="block text-sm font-medium text-slate-700 text-center">Verification Code</label>
          <input
            id="code"
            type="text"
            required
            maxLength={6}
            className="mt-4 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-center text-2xl font-bold tracking-[0.5em] text-slate-900 outline-none transition focus:border-slate-900 focus:bg-white placeholder:text-slate-300"
            placeholder="000000"
            value={code}
            onChange={(e) => {
              setCode(e.target.value.replace(/[^0-9]/g, ""));
              if (error) clearError();
            }}
          />
        </div>

        <button
          type="submit"
          disabled={loading || code.length < 6}
          className="w-full rounded-2xl bg-blue-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Verifying...
            </>
          ) : "Verify Code"}
        </button>
      </form>

      <div className="text-center">
        <button 
          onClick={() => setStep(1)}
          className="text-sm font-medium text-slate-400 hover:text-slate-600 transition"
        >
          Entered the wrong email? Go back
        </button>
      </div>
    </div>
  );
}
