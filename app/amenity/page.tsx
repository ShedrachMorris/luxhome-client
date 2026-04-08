"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import PropertyNav from "../../components/PropertyNav";

export default function Amenity() {
  const router = useRouter();

  const [amenities, setAmenities] = useState([
    { name: "WiFi", icon: "📶", selected: false },
    { name: "Pool", icon: "🏊", selected: false },
    { name: "Parking", icon: "🚗", selected: false },
    { name: "Kitchen", icon: "🍳", selected: false },
    { name: "Air Conditioning", icon: "❄️", selected: false },
    { name: "Gym", icon: "🏋️", selected: false },
    { name: "Washer", icon: "🧺", selected: false },
    { name: "Dryer", icon: "🔄", selected: false },
    { name: "Smart TV", icon: "📺", selected: false },
    { name: "BBQ Grill", icon: "🔥", selected: false },
    { name: "Beach Access", icon: "🏖️", selected: false },
    { name: "Pet Friendly", icon: "🐾", selected: false },
    { name: "Elevator", icon: "🛗", selected: false },
    { name: "Workspace", icon: "💼", selected: false },
    { name: "Hot Tub", icon: "🛁", selected: false },
    { name: "EV Charger", icon: "⚡", selected: false },
  ]);
  const handleBack = () => router.back();

  const toggleAmenity = (index: number) => {
    const updated = [...amenities];
    updated[index].selected = !updated[index].selected;
    setAmenities(updated);
  };

  const handleContinue = () => {
    const selected = amenities.filter((item) => item.selected).map((a) => a.name);
    localStorage.setItem("selectedAmenities", JSON.stringify(selected));
    router.push("/review");
  };

  return (
    <div className="h-[200vh] bg-[#f7f7f5]">
      <PropertyNav />

      <div className="p-10 flex items-center justify-center">
        <form className="border-2 border-[#e0e0dc] border-t-4 border-t-black bg-white w-full p-20">
          <div>
            <div className="text-sm font-thin text-black leading-relaxed">
              STEP 03 — AMENITIES
            </div>

            <h2 className="text-2xl font-thin text-black mt-2 leading-tight">
              What does your <br />
              property offer?
            </h2>

            <div className="text-sm font-thin text-[#b0b0aa] mt-3">
              Select all amenities available. Add custom ones below.
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20">
              {amenities.map((item, index) => (
                <div
                  key={index}
                  onClick={() => toggleAmenity(index)}
                  className={`flex items-center justify-between p-4 border rounded-md cursor-pointer transition
                    ${
                      item.selected
                        ? "border-black bg-white"
                        : "border-[#e0e0dc] bg-[#f7f7f5]"
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <span>{item.icon}</span>
                    <span className="text-sm font-thin">{item.name}</span>
                  </div>

                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center
                    ${
                      item.selected
                        ? "border-black bg-black text-white"
                        : "border-[#b0b0aa]"
                    }`}
                  >
                    {item.selected && <span className="text-xs">✓</span>}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-10 mt-20">
              <hr className="col-span-2 border-t border-[#e0e0dc] mt-10" />
                              <div className="grid grid-cols-3 gap-10">
                                  <button onClick={handleBack} type="button" className="border-[0.5px] border-[#b0b0aa] rounded-[3px] py-4 px-6 text-sm font-thin text-[#b0b0aa] hover:bg-[#b0b0aa] hover:bg-white hover:border-black hover:text-black transition-colors duration-300 cursor-pointer">
                                      <Image src="/backArrow.svg" alt="back arrow" width={30} height={30} className="inline-block mr-2" />
                                      BACK 
                                  </button>
                                  <button type="button" className="border-[0.5px] border-[#b0b0aa] rounded-[3px] py-4 px-6 text-sm font-thin text-[#b0b0aa] hover:bg-[#b0b0aa] hover:bg-white hover:border-black hover:text-black transition-colors duration-300 cursor-pointer">
                                      SAVE DRAFT 
                                  </button>
                                  <button onClick={handleContinue} type="button" className="border-[0.5px] border-[#b0b0aa] rounded-[3px] py-4 px-6 text-sm font-thin text-white bg-black hover:bg-[#b0b0aa] hover:bg-white hover:border-black hover:text-black transition-colors duration-300 cursor-pointer right-0">
                                      CONTINUE 
                                  
                                  </button>
                                  
                              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}