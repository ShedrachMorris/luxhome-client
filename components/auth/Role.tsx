"use client";

import { useAuthStore } from "@/store/authStore";
import { User, ShieldCheck } from "lucide-react";

export default function Role() {
  const { setRole, loading, error, clearError } = useAuthStore();

  const handleSelect = async (role: "renter" | "host") => {
    try {
      await setRole({ role });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Choose your role</h1>
        <p className="text-sm text-slate-500">How do you plan to use LuxHome?</p>
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600 border border-red-100 animate-in fade-in slide-in-from-top-1">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <button
          onClick={() => handleSelect("renter")}
          disabled={loading}
          className="group relative flex flex-col items-center justify-center gap-4 rounded-3xl border-2 border-slate-100 bg-white p-8 transition hover:border-blue-500 hover:bg-blue-50/30 disabled:opacity-50"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
            <User size={32} />
          </div>
          <div className="text-center">
            <h3 className="font-semibold text-slate-900">I'm a Renter</h3>
            <p className="mt-1 text-xs text-slate-500">I want to find and book luxury homes.</p>
          </div>
        </button>

        <button
          onClick={() => handleSelect("host")}
          disabled={loading}
          className="group relative flex flex-col items-center justify-center gap-4 rounded-3xl border-2 border-slate-100 bg-white p-8 transition hover:border-blue-500 hover:bg-blue-50/30 disabled:opacity-50"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 transition group-hover:bg-blue-600 group-hover:text-white">
            <ShieldCheck size={32} />
          </div>
          <div className="text-center">
            <h3 className="font-semibold text-slate-900">I'm a Host</h3>
            <p className="mt-1 text-xs text-slate-500">I want to list my luxury properties.</p>
          </div>
        </button>
      </div>
    </div>
  );
}
