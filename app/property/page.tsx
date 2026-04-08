"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Footerbutton from "@/components/Footerbutton";
import PropertyNav from "../../components/PropertyNav";

export default function Property() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    address1: "",
    address2: "",
    country: "",
    type: "",
  });

const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
  setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const params = new URLSearchParams(formData).toString();
    router.push(`/review?${params}`);
  };

  return (
    <div className="h-[250vh] bg-[#f7f7f5]">
      <PropertyNav />

      <div className="p-10 flex items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="border-[#e0e0dc] border-2 border-t-black border-t-4 bg-white w-full p-20"
        >
          <div>
            <div className="text-sm font-thin text-black">
              STEP 01 — BASICS
            </div>

            <h2 className="text-2xl font-thin mt-2">
              Tell us about <br />
              your property
            </h2>

            <div className="text-sm text-[#b0b0aa] mt-3">
              Give your listing a compelling title and describe what makes it
              special.
            </div>

            {/* TITLE */}
            <div className="mt-20">
              <label className="block text-[#b0b0aa] text-sm mb-2">
                PROPERTY TITLE *
              </label>
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                type="text"
                className="bg-[#f7f7f5] border border-[#b0b0aa] w-full py-4 px-3"
                placeholder="e.g. Luxurious 3-bedroom apartment"
              />
            </div>

            {/* DESCRIPTION */}
            <div className="mt-10">
              <label className="block text-[#b0b0aa] text-sm mb-2">
                PROPERTY DESCRIPTION *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={6}
                className="bg-[#f7f7f5] border border-[#b0b0aa] w-full py-4 px-3"
              />
            </div>

            {/* GRID */}
            <div className="grid grid-cols-2 gap-10 mt-10">
              <div>
                <label className="text-[#b0b0aa] text-sm mb-2 block">
                  STREET ADDRESS 1 *
                </label>
                <input
                  name="address1"
                  value={formData.address1}
                  onChange={handleChange}
                  type="text"
                  className="bg-[#f7f7f5] border border-[#b0b0aa] w-full py-4 px-3"
                />
              </div>

              <div>
                <label className="text-[#b0b0aa] text-sm mb-2 block">
                  STREET ADDRESS 2 *
                </label>
                <input
                  name="address2"
                  value={formData.address2}
                  onChange={handleChange}
                  type="text"
                  className="bg-[#f7f7f5] border border-[#b0b0aa] w-full py-4 px-3"
                />
              </div>

              <div>
                <label className="text-[#b0b0aa] text-sm mb-2 block">
                  COUNTRY *
                </label>
                <input
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  type="text"
                  className="bg-[#f7f7f5] border border-[#b0b0aa] w-full py-4 px-3"
                />
              </div>

              <div>
                <label className="text-[#b0b0aa] text-sm mb-2 block">
                  PROPERTY TYPE *
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="bg-[#f7f7f5] border border-[#b0b0aa] w-full py-4 px-3"
                >
                  <option value="">Select type</option>
                  <option value="apartment">Apartment</option>
                  <option value="duplex">Duplex</option>
                  <option value="bungalow">Bungalow</option>
                  <option value="villa">Villa</option>
                  <option value="cottage">Cottage</option>
                  <option value="penthouse">Penthouse</option>
                  <option value="cabin">Cabin</option>
                  <option value="studio">Studio</option>
                  <option value="loft">Loft</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            {/* BUTTON */}
            <div className="mt-10">
              <Footerbutton />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}