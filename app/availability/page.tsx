"use client";
import { useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import FooterbtnWithBack from "../../components/FooterbtnWithBack";
import PropertyNav from "../../components/PropertyNav";


export default function Availability() {
  const [mode, setMode] = useState("available");
  const [availableDates, setAvailableDates] = useState<Date[]>([]);

  const handleDayClick = (day: Date) => {
    const exists = availableDates.find(
      (d) => d.toDateString() === day.toDateString()
    );

    if (mode === "available") {
      if (!exists) {
        setAvailableDates([...availableDates, day]);
      }
    } else {
      setAvailableDates(
        availableDates.filter(
          (d) => d.toDateString() !== day.toDateString()
        )
      );
    }
  };

  return (
    <div className="h-[200vh] bg-[#f7f7f5]">
      <PropertyNav />

      <div className="p-10 flex items-center justify-center">
        <form
          action=""
          className="border-[#e0e0dc] border-2 border-t-black border-t-4 bg-white w-full p-20"
        >
          <div>
            
            <div className="text-sm font-thin text-black leading-relaxed">
              STEP 04 — AVAILABILITY
            </div>

            <h2 className="text-2xl font-thin text-black mt-2 leading-tight">
              Set your
              <br />
availability
            </h2>

            <div className="text-sm font-thin text-[#b0b0aa] leading-relaxed mt-3">
              Select the dates when your property is available for booking.
            </div>

            
            <div className="mt-16">
            
              <div className="flex gap-3 mb-6">
                <button
                  type="button"
                  onClick={() => setMode("available")}
                  className={`border px-4 py-2 text-sm ${
                    mode === "available" ? "bg-black text-white" : ""
                  }`}
                >
                  MARK AVAILABLE
                </button>

                <button
                  type="button"
                  onClick={() => setMode("unavailable")}
                  className={`border px-4 py-2 text-sm ${
                    mode === "unavailable" ? "bg-black text-white" : ""
                  }`}
                >
                  MARK UNAVAILABLE
                </button>
              </div>

              
              <div className="flex justify-center">
                <DayPicker
                  mode="multiple"
                  selected={availableDates}
                  onDayClick={handleDayClick}
                  modifiers={{
                    available: availableDates,
                  }}
                  modifiersClassNames={{
                    available: "bg-black text-white rounded-full",
                  }}
                />
              </div>

           
              <div className="flex gap-6 mt-6 text-sm justify-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-black"></div>
                  <span>Available</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 border border-black"></div>
                  <span>Unavailable</span>
                </div>
              </div>
            </div>

            
            <div className="gap-4 mt-20">
              <div className="grid grid-cols-2 gap-10">
                <FooterbtnWithBack />
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}