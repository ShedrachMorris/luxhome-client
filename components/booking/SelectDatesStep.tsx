import React from "react";
import { X, Calendar as CalendarIcon, Minus, Plus } from "lucide-react";
import MockCalendar from "./MockCalendar";

interface SelectDatesStepProps {
  onNext: () => void;
  onClose: () => void;
}

export default function SelectDatesStep({
  onNext,
  onClose,
}: SelectDatesStepProps) {
  const septDays = Array.from({ length: 30 }, (_, i) => i + 1);
  const octDays = Array.from({ length: 31 }, (_, i) => i + 1);

  const septLayout = [null, ...septDays, null, null, null, null];
  const octLayout = [null, null, null, ...octDays, null];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold text-slate-800">
          Select Your Dates
        </h1>
        <button
          onClick={onClose}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition font-medium"
        >
          <X size={20} /> <span className="hidden sm:inline">Close</span>
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div>
          <label className="block text-lg font-medium text-slate-800 mb-3">
            Add Check-In Date
          </label>
          <div className="flex items-center gap-3 bg-white border border-[#1E3A8A] rounded-md px-4 py-3 mb-6 shadow-sm">
            <CalendarIcon size={20} className="text-[#1E3A8A]" />
            <span className="text-slate-700 font-medium">Sept 24, 2025</span>
          </div>
          <MockCalendar
            monthYear="Sept 2024"
            days={septLayout}
            activeDay={24}
            highlightedDays={[25, 26, 27, 28, 29, 30]}
          />
        </div>
        <div>
          <label className="block text-lg font-medium text-slate-800 mb-3">
            Add Check-Out Date
          </label>
          <div className="flex items-center gap-3 bg-white border border-slate-300 rounded-md px-4 py-3 mb-6 text-slate-400">
            <CalendarIcon size={20} />
            <span>Add date</span>
          </div>
          <MockCalendar
            monthYear="Oct 2024"
            days={octLayout}
            activeDay={1}
            highlightedDays={[]}
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div>
          <h3 className="text-lg font-medium text-slate-800 mb-4">Guests</h3>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition shadow-sm bg-white">
              <Minus size={18} />
            </button>
            <span className="text-lg font-medium text-slate-800 w-4 text-center">
              1
            </span>
            <button className="w-10 h-10 rounded-full border border-[#1E3A8A] flex items-center justify-center text-[#1E3A8A] hover:bg-blue-50 transition shadow-sm bg-white">
              <Plus size={18} />
            </button>
          </div>
          <p className="text-slate-500 mt-2 text-sm">Adults (Max 6)</p>
        </div>

        <div className="bg-[#E6F4EA] border border-[#A8DAB5] rounded-lg p-5 w-full md:w-auto md:min-w-[400px]">
          <p className="text-slate-600 font-medium mb-1">
            Estimated Nights(10nights)
          </p>
          <p className="text-[#1E3A8A] text-2xl md:text-3xl font-semibold mb-1">
            #2,150,000
          </p>
          <p className="text-slate-500 text-sm">Including fees and taxes</p>
        </div>
      </div>

      <div className="flex justify-center mt-10">
        <button
          onClick={onNext}
          className="bg-[#1E3A8A] hover:bg-blue-900 text-white font-medium text-lg py-4 rounded-md w-full md:w-[400px] transition shadow-md"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
