"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Menu, Bell, UserCheck, LogOut } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface TopNavigationProps {
  title?: string;
  showSearch?: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const TopNavigation = ({
  title = "Dashboard",
  setSidebarOpen,
}: TopNavigationProps) => {
  const router = useRouter();

  const handleMenuClick = () => {
    setSidebarOpen(true);
  };
  const handleNotificationClick = () => {
    router.push("/dashboard/notifications");
  };

  return (
    <header className="flex items-center justify-between h-14 sm:h-16 px-3 sm:px-4 bg-white border-b border-gray-200 lg:px-6">
      <div className="flex items-center lg:hidden">
        <Image
          src="https://pakwakeels.s3.ap-south-1.amazonaws.com/logo.png"
          alt="Pak Wakeel"
          width={120}
          height={52}
          className="object-contain h-[2.5rem] sm:h-[2.5rem] w-auto"
          priority
        />
      </div>

      <div className="hidden lg:flex items-center">
        <h1 className="ml-2 text-lg font-semibold text-gray-900 lg:ml-0">
          {title}
        </h1>
      </div>

      <div className="flex items-center space-x-2 sm:space-x-3">
        <Button
          variant="ghost"
          size="lg"
          className="lg:hidden p-2"
          onClick={handleMenuClick}
        >
          <Menu className="h-8 w-8" />
        </Button>

        {/* Notifications */}
        <Button
          variant="ghost"
          size="sm"
          className="relative p-2 hidden lg:block"
          onClick={handleNotificationClick}
        >
          <Bell className="h-8 w-8 " />
          <span className="absolute -top-0.5 -right-0.5 h-2 w-2 sm:h-2.5 sm:w-2.5 bg-red-500 rounded-full border border-white"></span>
        </Button>

        {/* Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="hidden lg:flex items-center space-x-3 cursor-pointer">
              <Avatar className="h-8 w-8 ml-2">
                <AvatarImage
                  src="/placeholder-avatar.jpg"
                  alt="Profile Image"
                />
                <AvatarFallback>KH</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-[0.8rem] font-medium text-gray-900 truncate">
                  Kamran Haider
                </p>
                <p className="text-[0.7rem] text-gray-500 truncate">
                  Criminal Lawyer
                </p>
              </div>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-48 sm:w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">Admin User</p>
                <p className="text-xs leading-none text-muted-foreground">
                  admin@pakwakeel.com
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <UserCheck className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};
