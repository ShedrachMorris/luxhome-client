import Footerbutton from "@/components/Footerbutton";
import PropertyNav from "../../components/PropertyNav";
export default function Property() {
  return (
    <div className="h-[250vh] bg-[#f7f7f5]">
      <PropertyNav />
      <div className="p-10 flex items-center justify-center">
        <form
          action=""
          className="border-[#e0e0dc] border-2 border-t-black border-t-4 bg-white w-full p-20"
        >
          <div>
            <div className="text-sm font-thin text-black leading-relaxed">
              STEP 01 — BASICS
            </div>

            <h2 className="text-2xl font-thin text-black mt-2 leading-tight">
              Tell us about <br />
              your property
            </h2>

            <div className="text-sm font-thin text-[#b0b0aa] leading-relaxed mt-3">
              Give your listing a compelling title and describe what makes it
              special.
            </div>

            <div className="gap-4 mt-20">
              <label className="block text-[#b0b0aa] text-sm font-thin mb-2">
                PROPERTY TITLE *
              </label>
              <input
                type="text"
                className="bg-[#f7f7f5] border-[#b0b0aa] border-[0.5px] rounded-[3px] w-full py-4 px-3 text-gray-700 leading-tight"
                placeholder="e.g. Luxurious 3-bedroom apartment in the heart of the city"
              />
              <label className="text-[#b0b0aa] block text-sm font-thin mb-2 mt-10">
                PROPERTY DESCRIPTION *
              </label>
              <textarea
                className="bg-[#f7f7f5] border-[#b0b0aa] border-[0.5px] rounded-[3px] w-full py-4 px-3 text-gray-700 leading-tight"
                placeholder="Describe your property, highlighting its unique features and amenities. Include details about the location, nearby attractions, and any special touches that make it stand out."
                rows={6}
              ></textarea>
              <div className="grid grid-cols-2 gap-10">
                <div className="flex flex-col">
                  <label className="text-[#b0b0aa] block text-sm font-thin mb-2 mt-10">
                    STREET ADDRESS *
                  </label>
                  <input
                    type="text"
                    className="bg-[#f7f7f5] border-[#b0b0aa] border-[0.5px] rounded-[3px] w-full py-4 px-3 text-gray-700 leading-tight"
                    placeholder="e.g. Luxurious 3-bedroom apartment in the heart of the city"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-[#b0b0aa] block text-sm font-thin mb-2 mt-10">
                    STREET ADDRESS *
                  </label>
                  <input
                    type="text"
                    className="bg-[#f7f7f5] border-[#b0b0aa] border-[0.5px] rounded-[3px] w-full py-4 px-3 text-gray-700 leading-tight"
                    placeholder="e.g. Luxurious 3-bedroom apartment in the heart of the city"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-[#b0b0aa] block text-sm font-thin mb-2">
                    COUNTRY *
                  </label>
                  <input
                    type="text"
                    className="bg-[#f7f7f5] border-[#b0b0aa] border-[0.5px] rounded-[3px] w-full py-4 px-3 text-gray-700 leading-tight"
                    placeholder="e.g. Luxurious 3-bedroom apartment in the heart of the city"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-[#b0b0aa] text-sm font-thin mb-2">
                    PROPERTY TYPE *
                  </label>

                  <select className="py-4 px-3 bg-[#f7f7f5] border border-[#b0b0aa] rounded-[3px] w-full py-3 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-black">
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
                    <option value="Other">Other</option>
                  </select>
                </div>
                <Footerbutton />
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
