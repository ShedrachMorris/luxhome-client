"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import FooterbtnWithBack from "../../components/FooterbtnWithBack";
import PropertyNav from "../../components/PropertyNav";

export default function Pricing() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    PPN: "",
    CURRENCY: "",
    CLEANING_FEE: "",
    SECURITY_DEPOSIT: "",
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const params = new URLSearchParams(formData).toString();
    router.push(`/review?${params}`);
  };
  return (
    <div className="h-[200vh] bg-[#f7f7f5]">
      <PropertyNav />

      <div className="p-10 flex items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="border-[#e0e0dc] border-2 border-t-black border-t-4 bg-white w-full p-20"
        >
          <div>
            <div className="text-sm font-thin text-black leading-relaxed">
              STEP 05 — PRICING
            </div>

            <h2 className="text-2xl font-thin text-black mt-2 leading-tight">
              Define your
              <br />
              pricing strategy
            </h2>

            <div className="text-sm font-thin text-[#b0b0aa] mt-3">
              Set competitive rates and optional discounts to attract bookings.
            </div>
            <div className="mt-20">
              <div className="grid grid-cols-2 gap-10">
                <div className="flex flex-col">
                  <label className="text-[#b0b0aa] block text-sm font-thin mb-2 mt-10">
                    PRICE PER NIGHT *
                  </label>
                  <input
                    name="PPN"
                    value={formData.PPN}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, PPN: e.target.value }))
                    }
                    type="number"
                    className="bg-[#f7f7f5] border-[#b0b0aa] border-[0.5px] rounded-[3px] w-full py-4 px-3 text-gray-700 leading-tight"
                    placeholder="e.g. $ 0"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="text-[#b0b0aa] block text-sm font-thin mb-2 mt-10">
                    CURRENCY *
                  </label>
                  <select
                    name="CURRENCY"
                    value={formData.CURRENCY}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        CURRENCY: e.target.value,
                      }))
                    }
                    className="h-12 px-3 bg-[#f7f7f5] border border-[#b0b0aa] rounded-[3px] w-full py-3 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-black"
                  >
                    <option value="USD">USD - US Dollar</option>
                    <option value="NGN">NGN - Nigerian Naira</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="GBP">GBP - British Pound</option>
                    <option value="JPY">JPY - Japanese Yen</option>
                    <option value="CAD">CAD - Canadian Dollar</option>
                    <option value="AUD">AUD - Australian Dollar</option>
                    <option value="CHF">CHF - Swiss Franc</option>
                    <option value="CNY">CNY - Chinese Yuan</option>
                  </select>
                </div>
                <div className="flex flex-col">
                  <label className="text-[#b0b0aa] block text-sm font-thin mb-2 mt-10">
                    CLEANING FEE
                  </label>
                  <input
                    name="CLEANING_FEE"
                    value={formData.CLEANING_FEE}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        CLEANING_FEE: e.target.value,
                      }))
                    }
                    type="number"
                    className="bg-[#f7f7f5] border-[#b0b0aa] border-[0.5px] rounded-[3px] w-full py-4 px-3 text-gray-700 leading-tight"
                    placeholder="e.g. $ 0"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-[#b0b0aa] block text-sm font-thin mb-2 mt-10">
                    SECURITY DEPOSIT
                  </label>
                  <input
                    name="SECURITY_DEPOSIT"
                    value={formData.SECURITY_DEPOSIT}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        SECURITY_DEPOSIT: e.target.value,
                      }))
                    }
                    type="number"
                    className="bg-[#f7f7f5] border-[#b0b0aa] border-[0.5px] rounded-[3px] w-full py-4 px-3 text-gray-700 leading-tight"
                    placeholder="e.g. $ 0"
                  />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-10 mt-20">
              <FooterbtnWithBack />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
