"use client";

import Link from "next/link";
import Image from "next/image";
import NavLink from "./NavLink";
import { useAuthStore } from "@/store/authStore";
import { DropdownMenuAvatar } from "./avatar-dropdown";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { user } = useAuthStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogoClick = () => {
    window.location.reload();
  };

  return (
    <nav className="relative flex items-center justify-between p-4 px-4 md:px-8 max-w-7xl mx-auto text-gray-400">
      <div className="cursor-pointer shrink-0" onClick={handleLogoClick}>
        <Image
          src="/logo.png"
          alt="LuxHome Logo"
          width={100}
          height={40}
          className="w-[100px] h-auto object-contain"
        />
      </div>

      <div className="hidden md:flex gap-6 items-center">
        <NavLink href="/" label="Home" />
        <NavLink href="/#about" label="About" />
        <NavLink href="/#services" label="Services" />
        <NavLink href="/property" label="Property" />
      </div>

      <div className="hidden md:flex items-center gap-3 shrink-0">
        {user ? (
          <DropdownMenuAvatar />
        ) : (
          <div className="flex items-center gap-[20px]">
            <Link
              href="/signup"
              className="bg-white  text-primary border border-primary py-1.5 px-6 rounded-md whitespace-nowrap"
            >
              Signup
            </Link>
            <Link
              href="/login"
              className="bg-[#1E3A8A] text-white py-1.5 px-6 rounded-md whitespace-nowrap"
            >
              Login
            </Link>
          </div>
        )}
      </div>

      <div className="md:hidden flex items-center gap-4 shrink-0">
        {user && <DropdownMenuAvatar />}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-gray-600 focus:outline-none"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg p-5 flex flex-col gap-4 z-50 md:hidden border-t">
          <div onClick={() => setIsMenuOpen(false)}>
            <NavLink href="/" label="Home" />
          </div>
          <div onClick={() => setIsMenuOpen(false)}>
            <NavLink href="/#about" label="About" />
          </div>
          <div onClick={() => setIsMenuOpen(false)}>
            <NavLink href="/#services" label="Services" />
          </div>
          <div onClick={() => setIsMenuOpen(false)}>
            <NavLink href="/property" label="Property" />
          </div>

          {!user && (
            <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-gray-100">
              <Link
                href="/signup"
                onClick={() => setIsMenuOpen(false)}
                className="bg-white  text-primary text-center border border-primary py-1.5 px-6 rounded-md whitespace-nowrap"
              >
                Signup
              </Link>
              <Link
                href="/login"
                onClick={() => setIsMenuOpen(false)}
                className="bg-[#1E3A8A] text-white font-medium text-center py-2 px-6 rounded-md"
              >
                Login
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
