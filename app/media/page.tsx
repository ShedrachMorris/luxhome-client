import FooterbtnWithBack from "../../components/FooterbtnWithBack";
import PropertyNav from "../../components/PropertyNav";
import Image from "next/image";
export default function Media() {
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
              STEP 02 — MEDIA
            </div>

            <h2 className="text-2xl font-thin text-black mt-2 leading-tight">
              Showcase your <br />
              space visually
            </h2>

            <div className="text-sm font-thin text-[#b0b0aa] leading-relaxed mt-3">
              Upload high-quality photos. The first image becomes your cover.
            </div>

            <div className="gap-4 mt-20">
              <div className="w-full flex items-center justify-center w-full">
                <label
                  htmlFor="file-upload"
                  className="flex flex-col items-center justify-center w-full h-70 border-2 border-[#e0e0dc] border-dashed rounded-sm cursor-pointer bg-[#f2f2f0] hover:bg-gray-200 hover:border-black transition duration-300"
                >
                    <Image src="/file-upload.svg" alt="file upload" width={40} height={40} />
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <p>Click to upload <span className="text-[#b0b0aa]">or drag and drop</span></p>
                        <p className="text-sm text-[#b0b0aa]">PNG, JPG, WEBP - Max 10MB each</p>
                        </div>
                        <input id="file-upload" type="file" className="hidden" />
                </label>
              </div>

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
