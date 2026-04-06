"use client";

import { useAuthStore } from "@/store/authStore";
import { AlertCircle, Bell } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ProfileHeader() {
  const { user } = useAuthStore();
  return (
    <div className="border-b border-b-gray-300 px-[30px] py-[20px] flex justify-between items-center">
      <div>
        <Link href={"/"}>
          <Image src={"/icons/logo.svg"} width={100} height={100} alt="" />
        </Link>
      </div>

      <div className="flex items-center gap-[20px]">
        <div className=" p-[10px] bg-gray-200 rounded-full text-primary-color">
          <Bell />{" "}
        </div>

        {user?.businessName && (
          <p className=" font-bold text-[20px] text-primary-color">
            {user?.businessName}{" "}
          </p>
        )}
      </div>
    </div>
  );
}
