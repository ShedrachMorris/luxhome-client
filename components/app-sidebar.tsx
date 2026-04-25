"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  ChevronRight,
  Home,
  CheckCircle,
  Clock,
  Users,
  Building2,
  MessageSquare,
} from "lucide-react";
import { SideHeader } from "./sidebar-header";
import SideFooter from "./side-footer";

const items = [
  { title: "Overview", url: "/admin/overview", icon: Home },
  { title: "Users", url: "/admin/users", icon: Users },

  {
    title: "Properties",
    url: "/admin/properties",
    icon: Building2,
  },
  {
    title: "Messages",
    url: "/admin/messages",
    icon: MessageSquare,
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-4 py-3 h-[72px] flex justify-center items-center">
        <SideHeader />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="flex flex-col gap-[10px]">
              {items.map((item) => {
                const isActive = pathname === item.url;
                const Icon = item.icon;

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      className={`group rounded-[4px] relative font-[500] text-[14px] px-[10px] py-[20px] rounded-[10px] flex items-center gap-2 transition-colors
                        ${
                          isActive
                            ? "bg-primary-color  text-white shadow-sm"
                            : "text-[#546881] hover:bg-white"
                        }`}
                    >
                      <Link href={item.url}>
                        <Icon className="w-5 h-5 shrink-0" />

                        <span>{item.title}</span>

                        {isActive && (
                          <ChevronRight
                            className="absolute right-2 w-4 h-4 text-white"
                            strokeWidth={2}
                          />
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SideFooter />
      </SidebarFooter>
    </Sidebar>
  );
}
