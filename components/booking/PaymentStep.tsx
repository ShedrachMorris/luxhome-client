import React, { useState } from "react";
import { X, CreditCard, Star } from "lucide-react";

interface PaymentStepProps {
  onNext: () => void;
  onClose: () => void;
}

export default function PaymentStep({ onNext, onClose }: PaymentStepProps) {
  const [paymentMethod, setPaymentMethod] = useState("card");

  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500 pb-20">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold text-slate-800">Make Your Payments</h1>
        <button onClick={onClose} className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition font-medium">
          <X size={20} /> <span className="hidden sm:inline">Close</span>
        </button>
      </div>

      <div className="grid lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_450px] gap-8 xl:gap-12">
        <div className="space-y-6">
          {/* Payment Methods */}
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => setPaymentMethod("card")}
              className={`flex items-center justify-center gap-2 rounded-md border py-3 px-4 font-medium transition flex-1 min-w-[140px]
                ${paymentMethod === "card" ? "border-[#1E3A8A] border-2 bg-white text-slate-800 shadow-sm" : "border-slate-300 bg-white text-slate-500 hover:border-slate-400"}`}
            >
              <CreditCard size={18} className={paymentMethod === "card" ? "text-blue-500" : ""} /> 
              Credit/Debit Card
            </button>
            <button 
              onClick={() => setPaymentMethod("paypal")}
              className={`flex items-center justify-center gap-2 rounded-md border py-3 px-4 font-medium transition flex-1 min-w-[140px]
                ${paymentMethod === "paypal" ? "border-[#1E3A8A] border-2 bg-white text-slate-800 shadow-sm" : "border-slate-300 bg-white text-slate-500 hover:border-slate-400"}`}
            >
              <span className="text-[#00457C] font-bold italic">Pay</span><span className="text-[#0079C1] font-bold italic">Pal</span>
            </button>
            <button 
              onClick={() => setPaymentMethod("apple")}
              className={`flex items-center justify-center gap-2 rounded-md border py-3 px-4 font-medium transition flex-1 min-w-[140px]
                ${paymentMethod === "apple" ? "border-[#1E3A8A] border-2 bg-white text-slate-800 shadow-sm" : "border-slate-300 bg-white text-slate-500 hover:border-slate-400"}`}
            >
              <span className="font-semibold text-slate-800">Apple pay</span>
            </button>
          </div>

          {/* Form */}
          <div className="space-y-6 pt-2">
            <div>
              <label className="block text-slate-800 font-medium mb-2 pl-1">Enter Your Card Number</label>
              <input 
                type="text" 
                placeholder="e.g. 4333 4566 7890" 
                className="w-full border border-[#1E3A8A] rounded-md px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-100 placeholder:text-slate-300"
              />
            </div>
            <div>
              <label className="block text-slate-800 font-medium mb-2 pl-1">Name On Card</label>
              <input 
                type="text" 
                placeholder="e.g. Eno Genevieve" 
                className="w-full border border-[#1E3A8A] rounded-md px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-100 placeholder:text-slate-300"
              />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-slate-800 font-medium mb-2 pl-1">Expiry Date</label>
                <input 
                  type="text" 
                  placeholder="e.g. 09/10" 
                  className="w-full border border-[#1E3A8A] rounded-md px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-100 placeholder:text-slate-300"
                />
              </div>
              <div>
                <label className="block text-slate-800 font-medium mb-2 pl-1">CVV</label>
                <input 
                  type="text" 
                  placeholder="***" 
                  className="w-full border border-[#1E3A8A] rounded-md px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-100 placeholder:text-slate-300"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-slate-800 font-medium mb-2 pl-1">Enter Your Country</label>
                <input 
                  type="text" 
                  placeholder="e.g. Nigeria" 
                  className="w-full border border-[#1E3A8A] rounded-md px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-100 placeholder:text-slate-300"
                />
              </div>
              <div>
                <label className="block text-slate-800 font-medium mb-2 pl-1">ZIP/Postal Code</label>
                <input 
                  type="text" 
                  placeholder="e.g. 209909" 
                  className="w-full border border-[#1E3A8A] rounded-md px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-100 placeholder:text-slate-300"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Booking Summary */}
        <div>
          <div className="bg-white rounded-lg p-6 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.1)] border border-slate-100">
            <div className="flex gap-4 mb-6">
              <div className="w-32 h-24 bg-slate-200 rounded-md overflow-hidden shrink-0">
                <img src="/house.png" alt="Property" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="font-semibold text-slate-800 leading-tight">Oceanview Luxury Apartment</h3>
                <p className="text-slate-500 text-sm mt-1 mb-2">Lekki Phase 1, Lagos</p>
                <div className="flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={14} fill="currentColor" className="text-yellow-400" />
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4 mb-4">
              <h4 className="font-medium text-slate-800 mb-1 text-lg">Booking Summary</h4>
              <p className="text-slate-500 text-sm">Sept 24 - Oct 1 - 6 Adults</p>
            </div>

            <div className="space-y-4 mb-6 text-slate-700">
              <div className="flex justify-between items-center text-lg">
                <span>#350,000 x 5 nights</span>
                <span>#1,750,000</span>
              </div>
              <div className="flex justify-between items-center text-lg">
                <span>Cleaning fee</span>
                <span>#250</span>
              </div>
              <div className="flex justify-between items-center text-lg">
                <span>Service fee</span>
                <span>#150</span>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 flex justify-between items-center text-xl font-semibold text-[#1E3A8A]">
              <span>Total fee</span>
              <span>#2,150,000</span>
            </div>
          </div>
          
          <div className="text-center mt-4">
            <p className="text-green-600 font-medium">Free Cancellation Before Oct 1</p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-12 md:mt-20">
        <button onClick={onNext} className="bg-[#1E3A8A] hover:bg-blue-900 text-white font-medium text-lg py-4 rounded-md w-full md:w-[450px] transition shadow-md">
          Confirm And Pay
        </button>
      </div>
    </div>
  );
}
