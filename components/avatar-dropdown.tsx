"use client";

import { useAuthStore } from "@/store/authStore";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ArrowDown,
  BadgeCheckIcon,
  BellIcon,
  ChevronDown,
  CreditCardIcon,
  LogOutIcon,
  MessageCircle,
  Settings,
} from "lucide-react";
import { Separator } from "./ui/separator";
import { useRouter } from "next/navigation";

export function DropdownMenuAvatar() {
  const { user, logout } = useAuthStore();
  const router = useRouter();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <div className="hover:cursor-pointer flex items-center gap-[8px] border border-primary-color w-fit mr-[100px] p-[2px] pr-[20px] rounded-full">
            <Avatar className="w-[50px] h-[50px] ">
              <AvatarImage src={user?.avatar} />
              <AvatarFallback>
                {user?.username?.charAt(0)?.toUpperCase()}{" "}
              </AvatarFallback>
            </Avatar>
            <ChevronDown className="font-900 text-primary-color" />
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="mt-[10px] w-[200px]">
        <DropdownMenuGroup className="space-y-[10px]">
          <DropdownMenuItem onClick={() => router.push(`/users/profile`)}>
            <BadgeCheckIcon />
            Profile
          </DropdownMenuItem>
          <Separator />
          <DropdownMenuItem onClick={() => router.push("/users/messages")}>
            <MessageCircle />
            Messages
          </DropdownMenuItem>
          <Separator />
          <DropdownMenuItem onClick={() => router.push("")}>
            <BellIcon />
            Notifications
          </DropdownMenuItem>
          <Separator />
          <DropdownMenuItem onClick={() => router.push("")}>
            <Settings />
            Settings
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => {
            logout();
            router.push("/");
          }}
        >
          <LogOutIcon />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
