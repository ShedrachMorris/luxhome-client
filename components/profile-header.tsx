"use client";

import { useAuthStore } from "@/store/authStore";
import { Bell, Search, User as UserIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

export default function ProfileHeader() {
  const { user } = useAuthStore();

  const getInitials = (name: string) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-slate-200/60">
      <div className="max-w-[1440px] mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link href="/" className="flex-shrink-0">
            <Image src="/icons/logo.svg" width={120} height={40} alt="LuxHomes" className="h-8 w-auto" />
          </Link>

          {/* Optional: Add a search bar or breadcrumbs here */}
        </div>

        <div className="flex items-center gap-6">
          <button className="relative p-2.5 rounded-2xl bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-primary-color transition-all">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>

          <div className="h-8 w-[1px] bg-slate-200 mx-1"></div>

          <div className="flex items-center gap-3 pl-1">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-900 leading-tight">
                {user?.username || "Guest User"}
              </p>
              <p className="text-[11px] font-semibold text-primary-color uppercase tracking-wider">
                {user?.role || "Member"}
              </p>
            </div>
            <Avatar className="h-11 w-11 border-2 border-slate-100 shadow-sm">
              <AvatarImage src={user?.avatar} />
              <AvatarFallback className="bg-primary-color/5 text-primary-color font-bold">
                {getInitials(user?.username || "U")}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </header>
  );
}
