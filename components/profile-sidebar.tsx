"use client";

import { useAuthStore } from "@/store/admin-auth-store";
import Link from "next/link";
import { ChevronRight, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { usePathname } from "next/navigation";
import { useState } from "react";
import CreatePropertySheet from "./create-property-sheet";

export default function ProfileSidebar() {
  const pathname = usePathname();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const sideNav = [
    {
      title: "Profile",
      link: `/users/profile`,
    },

    {
      title: "Messages",
      link: "/users/messages",
    },

    {
      title: "My Properties",
      link: "/users/my-properties",
    },
  ];

  return (
    <div className="border border-gray-300 shadow-2xl rounded-[20px] p-[20px] fixed">
      <div className="flex flex-col gap-[10px]">
        {sideNav.map((item, i) => {
          const current = pathname === item.link;

          return (
            <Link
              key={i}
              href={item.link}
              className={`${current ? " flex justify-between items-center border border-primary-color  rounded-[10px] text-gray-700 hover:text-primary-color text-[16px] p-[10px]" : "border border-gray-300 p-[10px] rounded-[10px] text-gray-700 hover:text-primary-color text-[16px]"}`}
            >
              {item.title}

              {current && <ChevronRight className="text-primary-color" />}
            </Link>
          );
        })}

        <Button
          onClick={() => setIsCreateOpen(true)}
          variant={"listProperty"}
          size={"listProperty"}
          className="mt-[20px]"
        >
          <Plus /> List New Property
        </Button>
      </div>

      <CreatePropertySheet open={isCreateOpen} onOpenChange={setIsCreateOpen} />
    </div>
  );
}
