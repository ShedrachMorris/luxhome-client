"use client";

import Image from "next/image";
import Link from "next/link";
import { Bell } from "lucide-react";
import { DropdownMenuAvatar } from "@/components/avatar-dropdown";
import { useAuthStore } from "@/store/authStore";

export default function BookingHeader() {
  const { user } = useAuthStore();

  return (
    <header className="bg-transparent pt-6 pb-4 px-6 md:px-12 flex items-center justify-between z-10 relative">
      <div className="flex items-center gap-10 w-full justify-between">
        <Link href="/" className="shrink-0 flex items-center">
          <Image src="/logo.png" alt="LuxHome" width={110} height={40} className="w-[100px] h-auto object-contain" />
        </Link>
        
        {/* Search Bar - hidden on very small screens */}
        <div className="hidden md:flex flex-1 max-w-md mx-6">
          <div className="bg-slate-200/50 backdrop-blur-sm border border-slate-300 rounded-md px-4 py-2 w-full text-slate-500 text-sm">
            Search for properties
          </div>
        </div>

        <div className="flex items-center gap-6 shrink-0 text-sm font-medium text-slate-700">
          <Link href="/wishlist" className="hidden md:block hover:text-slate-900 transition">Your Wishlist</Link>
          <Link href="/trips" className="hidden md:block hover:text-slate-900 transition">Your Trips</Link>
          
          <div className="relative cursor-pointer bg-white rounded-full p-2 shadow-sm border border-slate-100">
            <Bell size={20} className="text-slate-600" />
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
              5
            </span>
          </div>

          <div className="ml-2">
            <DropdownMenuAvatar />
          </div>
        </div>
      </div>
    </header>
  );
}
