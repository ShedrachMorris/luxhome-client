"use client";

import * as React from "react";
import Image from "next/image";
import {
  SidebarMenu,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const logo = "/icons/logo.svg";
const brand = "/images/brandname.png";

export function SideHeader() {
  const { state } = useSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem className="flex items-center justify-start gap-[10px] transition-all duration-300">
        {state === "expanded" ? (
          <>
            <Image src={logo} alt="brand logo" width={34} height={29} />
            <p className="text-primary-color font-900 text-[18px]">Lux Admin</p>
          </>
        ) : (
          <Image src={logo} alt="brand logo" width={44} height={40} />
        )}
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
