"use client";

import { useState, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import FooterbtnWithBack from "../../components/FooterbtnWithBack";
import PropertyNav from "../../components/PropertyNav";
import Image from "next/image";

export default function Media() {
  const [images, setImages] = useState<File[]>([]);
  const router = useRouter();

  const handleFiles = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const fileArray = Array.from(files);

    if (images.length + fileArray.length > 5) {
      alert("Maximum 5 images allowed");
      return;
    }

    setImages((prev) => [...prev, ...fileArray]);
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const base64Images = await Promise.all(
      images.map((file) => {
        return new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = (error) => reject(error);
        });
      }),
    );

    localStorage.setItem("propertyImages", JSON.stringify(base64Images));
    router.push("/review");
  };

  return (
    <div className="h-[200vh] bg-[#f7f7f5]">
      <PropertyNav />
      <div className="p-10 flex items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="border-2 border-[#e0e0dc] border-t-4 border-t-black bg-white w-full p-20"
        >
          <h2 className="text-2xl font-thin mt-2">STEP 02 — MEDIA</h2>

          {/* File Upload */}
          <div className="mt-10">
            <label
              htmlFor="file-upload"
              className="flex flex-col items-center justify-center w-full h-70 border-2 border-dashed cursor-pointer bg-[#f2f2f0] hover:bg-gray-200 hover:border-black"
            >
              <Image
                src="/file-upload.svg"
                alt="upload"
                width={40}
                height={40}
              />
              <p className="pt-5 text-center">
                Click to upload or drag and drop
              </p>
              <input
                id="file-upload"
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                onChange={handleFiles}
              />
            </label>

            {images.length > 0 && (
              <div className="grid grid-cols-3 gap-4 mt-6">
                {images.map((file, index) => (
                  <div key={index} className="relative group">
                    <Image
                      src={URL.createObjectURL(file)}
                      alt={`preview-${index}`}
                      width={300}
                      height={200}
                      className="w-full h-100 object-cover rounded"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded transition">
                      <div className="bg-white p-2 rounded hover:bg-gray-300">
                        <Image
                          src="/bin.svg"
                          alt="delete"
                          width={20}
                          height={20}
                          className="cursor-pointer"
                          onClick={() => removeImage(index)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-10">
            <FooterbtnWithBack />
          </div>
        </form>
      </div>
    </div>
  );
}
