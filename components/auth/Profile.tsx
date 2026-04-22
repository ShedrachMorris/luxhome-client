"use client";

import { useState, useRef } from "react";
import { useAuthStore } from "@/store/authStore";
import { Camera, Plus } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";

export default function Profile() {
  const { completeProfile, loading, error, clearError, user } = useAuthStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    displayName: "",
    phone: "",
    businessName: "",
  });
  const [avatar, setAvatar] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatar(file);
      setPreview(URL.createObjectURL(file));
      if (error) clearError();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await completeProfile({
        ...formData,
        avatar: avatar || undefined,
      });
      toast.success("Profile Completed", {
        description: "Your account is fully set up. Welcome to the community!",
      });
    } catch (err: any) {
      toast.error("Profile Error", {
        description: err.response?.data?.message || "Something went wrong while completing your profile.",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Complete profile</h1>
        <p className="text-sm text-slate-500">Tell us a bit more about yourself.</p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="flex flex-col items-center justify-center gap-4">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="group relative h-28 w-28 cursor-pointer overflow-hidden rounded-full border-4 border-slate-50 bg-slate-100 shadow-sm transition hover:border-blue-100"
          >
            {preview ? (
              <Image src={preview} alt="Preview" fill className="object-cover" />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center text-slate-400">
                <Camera size={32} />
              </div>
            )}
            <div className="absolute inset-0 flex items-center justify-center bg-slate-900/40 opacity-0 transition group-hover:opacity-100">
               <Plus className="text-white" />
            </div>
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*" 
            onChange={handleFileChange}
          />
          <p className="text-xs text-slate-400">Upload profile photo</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Display Name</label>
            <input
              type="text"
              required
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:bg-white"
              placeholder="Jane Doe"
              value={formData.displayName}
              onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Phone Number</label>
            <input
              type="tel"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:bg-white"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Business Name (Optional)</label>
            <input
              type="text"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:bg-white"
              placeholder="Luxury Stay LLC"
              value={formData.businessName}
              onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-2xl bg-blue-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? "Finishing..." : "Complete Profile"}
        </button>
      </form>
    </div>
  );
}
