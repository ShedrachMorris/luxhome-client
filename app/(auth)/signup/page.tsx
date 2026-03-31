"use client";

import { useAuthStore } from "@/store/authStore";
import Register from "@/components/auth/Register";
import Verify from "@/components/auth/Verify";
import Role from "@/components/auth/Role";
import Profile from "@/components/auth/Profile";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Signup() {
  const { step, accessToken } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (accessToken) {
      router.push("/");
    }
  }, [accessToken, router]);

  const renderStep = () => {
    switch (step) {
      case 1: return <Register />;
      case 2: return <Verify />;
      case 3: return <Role />;
      case 4: return <Profile />;
      default: return <Register />;
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-6 py-12">
      <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-10 shadow-xl shadow-slate-200/50 sm:p-12 transition-all duration-500">
        
        {/* Step Progress Bar */}
        <div className="mb-8 flex items-center justify-between gap-2 px-2">
          {[1, 2, 3, 4].map((s) => (
            <div 
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                s <= step ? "bg-blue-800" : "bg-slate-100"
              }`}
            />
          ))}
        </div>

        {renderStep()}
        
      </div>
    </main>
  );
}
