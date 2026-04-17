import React from "react";

interface MockCalendarProps {
  monthYear: string;
  days: (number | null)[];
  activeDay?: number;
  highlightedDays?: number[];
}

export default function MockCalendar({ monthYear, days, activeDay, highlightedDays = [] }: MockCalendarProps) {
  const weekDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  return (
    <div className="bg-white border rounded-lg border-slate-300 w-full overflow-hidden">
      <div className="flex justify-between items-center px-4 py-3 border-b border-slate-300">
        <button className="text-slate-600 hover:text-slate-900">&lt;</button>
        <span className="font-semibold text-sm text-slate-800">{monthYear}</span>
        <button className="text-slate-600 hover:text-slate-900">&gt;</button>
      </div>
      <div className="p-2">
        <div className="grid grid-cols-7 text-center mb-2">
          {weekDays.map(d => <div key={d} className="text-xs font-semibold text-slate-400 py-1">{d}</div>)}
        </div>
        <div className="grid grid-cols-7 text-center gap-y-2">
          {days.map((day, i) => {
            if (day === null) return <div key={i} className="py-2 text-sm text-transparent">0</div>;
            
            const isActive = activeDay === day;
            const isHighlighted = highlightedDays.includes(day);

            return (
              <div key={i} className="flex justify-center items-center">
                <div className={`w-8 h-8 flex justify-center items-center rounded-full text-sm font-medium cursor-pointer transition
                  ${isActive ? "bg-[#1E3A8A] text-white shadow-sm" : 
                    isHighlighted ? "bg-blue-50 text-[#1E3A8A]" : 
                    "text-slate-700 hover:bg-slate-100"}`}
                >
                  {day}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
