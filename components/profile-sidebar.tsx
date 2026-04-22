"use client";

import { useAuthStore } from "@/store/admin-auth-store";
import Link from "next/link";
import {
  ChevronRight,
  Plus,
  User,
  MessageSquare,
  Building2,
  Settings,
  LayoutDashboard,
} from "lucide-react";
import { Button } from "./ui/button";
import { usePathname } from "next/navigation";
import { useState } from "react";
import CreatePropertySheet from "./create-property-sheet";

export default function ProfileSidebar() {
  const pathname = usePathname();
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const sideNav = [
    {
      title: "My Profile",
      link: `/users/profile`,
      icon: User,
    },
    {
      title: "My Properties",
      link: "/users/my-properties",
      icon: Building2,
    },
    {
      title: "Messages",
      link: "/users/messages",
      icon: MessageSquare,
    },
  ];

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-200/60 p-6 shadow-sm space-y-8">
      <div className="space-y-2">
        <p className="px-3 text-xs font-bold text-slate-400 uppercase tracking-widest">
          Menu
        </p>
        <div className="flex flex-col gap-1">
          {sideNav.map((item, i) => {
            const isActive = pathname === item.link;
            const Icon = item.icon;

            return (
              <Link
                key={i}
                href={item.link}
                className={`group flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-200 ${
                  isActive
                    ? "bg-primary-color/10 text-primary-color"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`h-5 w-5 ${isActive ? "text-primary-color" : "text-slate-400 group-hover:text-slate-600"}`}
                  />
                  <span className="font-semibold text-sm">{item.title}</span>
                </div>
                {isActive && <ChevronRight className="h-4 w-4" />}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="pt-4">
        <Button
          onClick={() => setIsCreateOpen(true)}
          variant="listProperty"
          className="w-full h-14 rounded-2xl bg-primary-color text-white shadow-lg shadow-primary-color/20 hover:shadow-xl hover:shadow-primary-color/30 transition-all flex items-center justify-center gap-2 text-sm font-bold"
        >
          <Plus className="h-5 w-5" />
          <span>List New Property</span>
        </Button>
      </div>

      <CreatePropertySheet open={isCreateOpen} onOpenChange={setIsCreateOpen} />
    </div>
  );
}
