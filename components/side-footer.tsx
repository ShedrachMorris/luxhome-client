"use client";

import { LogOut, Settings } from "lucide-react";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "./ui/sidebar";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/admin-auth-store";

const items = [
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
];

export default function SideFooter() {
  const router = useRouter();
  const { logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push("/admin-login");
  };

  return (
    <SidebarMenu className="flex flex-col gap-[10px]">
      {items.map((item) => (
        <SidebarMenuItem key={item.title}>
          <SidebarMenuButton
            className="font-[500] text-[14px] text-[#546881] px-[6px] py-[8px] hover:bg-white"
            asChild
          >
            <a href={item.url}>
              <item.icon />
              <span>{item.title}</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}

      {/* Separate Log Out item with onClick */}
      <SidebarMenuItem>
        <SidebarMenuButton
          onClick={handleLogout}
          className="font-[500] text-[14px] text-[#546881] px-[6px] py-[8px] hover:bg-white cursor-pointer"
        >
          <LogOut />
          <span>Log Out</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
