import React from "react";
import { SidebarTrigger } from "./ui/sidebar";
import { SearchInput } from "./search-input";

export default function DashHeader() {
  return (
    <div className="w-full h-[72px] border-b border-b-gray-200 flex  items-center gap-[20px] px-[16px]">
      <SidebarTrigger /> <SearchInput />
    </div>
  );
}
