"use client";

import Link from "next/link";
import Image from "next/image";
import NavLink from "./NavLink";
import { useAuthStore } from "@/store/authStore";
import { DropdownMenuAvatar } from "./avatar-dropdown";

export default function Navbar() {
  const { user } = useAuthStore();

  const handleLogoClick = () => {
    window.location.reload();
  };

  return (
    <nav className="flex items-center justify-between p-4 text-gray-400">
      <div className="cursor-pointer" onClick={handleLogoClick}>
        <Image src="/logo.png" alt="LuxHome Logo" width={100} height={50} />
      </div>
      <div className="flex gap-6 ">
        <NavLink href="/" label="Home" />
        <NavLink href="/#about" label="About" />
        <NavLink href="/#services" label="Services" />
        <NavLink href="/property" label="Property" />
      </div>

      {user && <DropdownMenuAvatar />}

      {!user && (
        <div className=" flex gap-3">
          <Link
            href="/contact"
            className="border-2 border-[#1E3A8A] rounded-md py-1.5 px-3"
          >
            Contact Us
          </Link>
          <Link
            href="/login"
            className="bg-[#1E3A8A] text-white py-1.5 px-6 rounded-md"
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}
