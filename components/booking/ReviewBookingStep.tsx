import React from "react";
import { X, Calendar as CalendarIcon, Star } from "lucide-react";

interface ReviewBookingStepProps {
  onNext: () => void;
  onClose: () => void;
}

export default function ReviewBookingStep({ onNext, onClose }: ReviewBookingStepProps) {
  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500 pb-20">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold text-slate-800">Review Your Booking</h1>
        <button onClick={onClose} className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition font-medium">
          <X size={20} /> <span className="hidden sm:inline">Close</span>
        </button>
      </div>

      <div className="grid lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_450px] gap-8">
        <div className="space-y-6">
          {/* Property Snippet */}
          <div className="bg-white rounded-lg p-4 flex flex-col sm:flex-row gap-5 shadow-sm border border-slate-200">
            <div className="w-full sm:w-48 h-32 bg-slate-200 rounded-md overflow-hidden shrink-0">
              <img src="/house.png" alt="Property" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="text-xl font-semibold text-slate-800">Oceanview Luxury Apartment</h3>
              <p className="text-slate-500 mt-1 mb-3">Lekki Phase 1, Lagos</p>
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={18} fill="currentColor" className="text-yellow-400" />
                ))}
              </div>
            </div>
          </div>

          {/* Trip Details */}
          <div className="bg-white rounded-lg p-6 sm:p-8 shadow-sm border border-slate-200">
            <h3 className="text-lg font-medium text-slate-800 mb-6">Your Trip Details</h3>
            
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <div>
                <label className="block text-slate-500 text-sm mb-2">Check-In Date</label>
                <div className="flex items-center gap-2 border border-[#1E3A8A] rounded-md px-3 py-3 w-full">
                  <CalendarIcon size={18} className="text-[#1E3A8A] shrink-0" />
                  <span className="text-slate-700 text-sm font-medium whitespace-nowrap overflow-hidden text-ellipsis">Sept 24, 2025</span>
                </div>
              </div>
              <div>
                <label className="block text-slate-500 text-sm mb-2">Check-Out Date</label>
                <div className="flex items-center gap-2 border border-[#1E3A8A] rounded-md px-3 py-3 w-full">
                  <CalendarIcon size={18} className="text-[#1E3A8A] shrink-0" />
                  <span className="text-slate-700 text-sm font-medium whitespace-nowrap overflow-hidden text-ellipsis">Oct 1, 2025</span>
                </div>
              </div>
              <div>
                <label className="block text-slate-500 text-sm mb-2">Number of Guest</label>
                <div className="border border-[#1E3A8A] rounded-md px-4 py-3 w-full">
                  <span className="text-slate-700 text-sm font-medium">6 Adults</span>
                </div>
              </div>
            </div>

            <button className="text-[#1E3A8A] font-semibold hover:underline mt-2">
              Edit Date or Guests
            </button>
          </div>

          {/* Cancellation Info */}
          <div className="bg-[#E6F4EA] border border-[#A8DAB5] rounded-lg p-5">
            <p className="text-green-800 font-semibold mb-1">Free cancellation before Oct 1</p>
            <p className="text-slate-500 text-sm">Cancel at least 30days before check-in for a full refund.</p>
          </div>
        </div>

        {/* Right Column - Price Breakdown */}
        <div>
          <div className="bg-white rounded-lg p-6 sm:p-8 shadow-sm border border-slate-200">
            <h3 className="text-lg font-medium text-slate-800 mb-6">Price Breakdown</h3>
            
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

            <div className="pt-6 border-t border-slate-200 flex justify-between items-center text-xl font-semibold text-[#1E3A8A] mb-8">
              <span>Total fee</span>
              <span>#2,150,000</span>
            </div>

            <button onClick={onNext} className="bg-[#1E3A8A] hover:bg-blue-900 text-white font-medium text-base py-4 rounded-md w-full transition shadow-md mb-4 xl:mb-6">
              Continue
            </button>
            <p className="text-center text-slate-500">You won't be charged yet</p>
          </div>
        </div>
      </div>
    </div>
  );
}
