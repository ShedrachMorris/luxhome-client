"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkProps{
  href: string;
  label: string;
}

export default function NavLink({href, label}: NavLinkProps){

  const pathname = usePathname();

  const isActive = pathname === href;

  // For anchor links, use regular anchor tag
  if (href.startsWith("#")) {
    return (
      <a
        href={href}
        className={`transition-colors ${
          isActive ? "text-black font-medium" : "text-gray-400"
        }`}
      >
        {label}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={` transition-colors ${
        isActive ? "text-black font-medium" : "text-gray-400"
      }`}
    >
      {label}
    </Link>
  );
}