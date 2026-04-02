"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/admin-auth-store";
import { AppSidebar } from "@/components/app-sidebar";
import DashHeader from "@/components/dash-header";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { isAuthenticated, user, isHydrated } = useAuthStore();

  useEffect(() => {
    if (isHydrated && (!isAuthenticated || user?.role !== "admin")) {
      router.push("/admin-login");
    }
  }, [isAuthenticated, user, isHydrated, router]);

  if (!isHydrated || !isAuthenticated || user?.role !== "admin") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="bg-[#F5F7F9] w-full overflow-x-hidden">
        <DashHeader />
        {children}
      </main>
    </SidebarProvider>
  );
}
