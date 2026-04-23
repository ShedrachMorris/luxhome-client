"use client";

import { useAuthStore } from "@/store/authStore";
import Link from "next/link";
import {
  ChevronRight,
  Plus,
  User,
  MessageSquare,
  Building2,
  Settings,
  LayoutDashboard,
  ShieldCheck,
  Loader2,
  Calendar,
} from "lucide-react";
import { Button } from "./ui/button";
import { usePathname } from "next/navigation";
import { useState } from "react";
import CreatePropertySheet from "./create-property-sheet";
import { toast } from "sonner";

export default function ProfileSidebar() {
  const pathname = usePathname();
  const { user, applyToBeHost, loading } = useAuthStore();
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const isHost = user?.role === "host";
  const isRenter = user?.role === "renter";

  const sideNav = [
    {
      title: "My Profile",
      link: `/users/profile`,
      icon: User,
    },
    ...(isHost
      ? [
          {
            title: "My Properties",
            link: "/users/my-properties",
            icon: Building2,
          },
        ]
      : []),
    ...(isRenter
      ? [
          {
            title: "My Bookings",
            link: "/users/bookings",
            icon: Calendar,
          },
        ]
      : []),
    {
      title: "Messages",
      link: "/users/messages",
      icon: MessageSquare,
    },
  ];

  const handleApplyHost = async () => {
    try {
      await applyToBeHost();
      toast.success("Application Sent", {
        description: "Your request to become a host has been submitted.",
      });
    } catch (err: any) {
      toast.error("Application Failed", {
        description: err.response?.data?.message || "Something went wrong.",
      });
    }
  };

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
        {isHost ? (
          <Button
            onClick={() => setIsCreateOpen(true)}
            variant="listProperty"
            className="w-full h-14 rounded-2xl bg-primary-color text-white shadow-lg shadow-primary-color/20 hover:shadow-xl hover:shadow-primary-color/30 transition-all flex items-center justify-center gap-2 text-sm font-bold"
          >
            <Plus className="h-5 w-5" />
            <span>List New Property</span>
          </Button>
        ) : isRenter ? (
          <div className="space-y-4">
            {user?.hostApplicationStatus === "pending" ? (
              <div className="flex flex-col items-center gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-100 text-center">
                <div className="h-10 w-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                  <Loader2 className="h-5 w-5 animate-spin" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-amber-900">
                    Application Pending
                  </p>
                  <p className="text-[11px] text-amber-700 leading-tight">
                    Admin is reviewing your host application.
                  </p>
                </div>
              </div>
            ) : (
              <Button
                onClick={handleApplyHost}
                disabled={loading}
                className="w-full h-14 rounded-2xl bg-slate-900 text-white shadow-lg shadow-slate-900/10 hover:shadow-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2 text-sm font-bold"
              >
                {loading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <ShieldCheck className="h-5 w-5" />
                )}
                <span>Become a Host</span>
              </Button>
            )}
          </div>
        ) : null}
      </div>

      {isHost && (
        <CreatePropertySheet
          open={isCreateOpen}
          onOpenChange={setIsCreateOpen}
        />
      )}
    </div>
  );
}
