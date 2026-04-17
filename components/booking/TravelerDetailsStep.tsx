import React from "react";
import { X } from "lucide-react";

interface TravelerDetailsStepProps {
  onNext: () => void;
  onClose: () => void;
}

export default function TravelerDetailsStep({ onNext, onClose }: TravelerDetailsStepProps) {
  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500 pb-20">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl md:text-3xl font-semibold text-slate-800">Who's Travelling?</h1>
        <button onClick={onClose} className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition font-medium">
          <X size={20} /> <span className="hidden sm:inline">Close</span>
        </button>
      </div>
      <p className="text-slate-500 mb-10">
        Note that your details are always shared with the host after your booking is confirmed
      </p>

      <div className="max-w-4xl space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-slate-800 font-medium mb-2">Enter Your First Name</label>
            <input 
              type="text" 
              placeholder="e.g. Genevieve" 
              className="w-full border border-[#1E3A8A] rounded-md px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-100 placeholder:text-slate-400"
            />
          </div>
          <div>
            <label className="block text-slate-800 font-medium mb-2">Enter Your Last Name</label>
            <input 
              type="text" 
              placeholder="e.g. Eno" 
              className="w-full border border-[#1E3A8A] rounded-md px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-100 placeholder:text-slate-400"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-slate-800 font-medium mb-2">Enter Your Email Address</label>
            <input 
              type="email" 
              placeholder="e.g. vieveeno@gmail.com" 
              className="w-full border border-[#1E3A8A] rounded-md px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-100 placeholder:text-slate-400"
            />
          </div>
          <div>
            <label className="block text-slate-800 font-medium mb-2">Enter Your Phone Number</label>
            <input 
              type="text" 
              placeholder="e.g. +234 811 788 2334" 
              className="w-full border border-[#1E3A8A] rounded-md px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-100 placeholder:text-slate-400"
            />
          </div>
        </div>

        <div>
          <label className="block text-slate-800 font-medium mb-2">
            Message To Host <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <textarea 
            rows={5}
            className="w-full border border-[#1E3A8A] rounded-md px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-100 resize-none"
          ></textarea>
        </div>
      </div>

      <div className="flex justify-center mt-12">
        <button onClick={onNext} className="bg-[#1E3A8A] hover:bg-blue-900 text-white font-medium text-lg py-4 rounded-md w-full md:w-[450px] transition shadow-md">
          Continue To Make Payments
        </button>
      </div>
    </div>
  );
}
