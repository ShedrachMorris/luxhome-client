import React from "react";
import { Check } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ConfirmationStep() {
  const router = useRouter();

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 py-20 flex flex-col items-center justify-center text-center">
      <h1 className="text-3xl md:text-5xl font-semibold text-slate-800 mb-4">Booking Confirmed</h1>
      <p className="text-slate-500 text-lg md:text-xl mb-4">
        A confirmation has been sent to vieveeno@gmail.com
      </p>
      <p className="text-slate-500 text-lg md:text-xl mb-12">
        Booking ID: <span className="text-orange-400 font-medium tracking-wide">LH 234901849</span>
      </p>

      <div className="w-32 h-32 md:w-40 md:h-40 bg-[#15803D] rounded-full flex items-center justify-center mb-16 shadow-lg shadow-green-900/20">
        <Check size={80} className="text-white" strokeWidth={3} />
      </div>

      <button onClick={() => router.push("/")} className="bg-[#1E3A8A] hover:bg-blue-900 text-white font-medium text-lg py-4 rounded-md w-full max-w-lg transition shadow-md">
        Go Back To Home
      </button>
    </div>
  );
}
