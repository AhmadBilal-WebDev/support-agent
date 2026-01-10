"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { X, ChevronDown, LogOut } from "lucide-react";
import Image from "next/image";
import { useSidebar } from "@/hooks/dashboardlayouthook";
import { getIcon } from "../utils/Iconsmap";
import sidebarConfig from "../sidebar.json";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface SidebarItem {
  title: string;
  href: string;
  icon: string;
  submenu?: SidebarItem[];
}

interface SidebarProps {
  className?: string;
}

export const Sidebar = ({
  className,
  sidebarOpen,
  setSidebarOpen,
}: SidebarProps & {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}) => {
  const { toggleSubmenu, isSubmenuExpanded, isActiveRoute } = useSidebar();

  const SidebarItemComponent = ({ item }: { item: SidebarItem }) => {
    const isActive = isActiveRoute(item.href);
    const hasSubmenu = item.submenu && item.submenu.length > 0;
    const isExpanded = isSubmenuExpanded(item.title);
    const IconComponent = getIcon(item.icon);

    if (hasSubmenu) {
      return (
        <div className="space-y-1">
          <button
            onClick={() => toggleSubmenu(item.title)}
            className={cn(
              "w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md transition-colors",
              "text-gray-600 hover:text-gray-900 hover:bg-gray-100",
              "group"
            )}
          >
            <div className="flex items-center">
              {IconComponent && <IconComponent className="mr-3 h-5 w-5" />}
              {item.title}
            </div>
          </button>
        </div>
      );
    }

    return (
      <Link
        href={item.href}
        className={cn(
          "flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
          isActive
            ? "text-green-600 bg-green-50"
            : "text-gray-600 hover:text-gray-900 hover:bg-gray-100",
          "group"
        )}
      >
        {IconComponent && <IconComponent className="mr-3 h-5 w-5" />}
        {item.title}
      </Link>
    );
  };

  return (
    <>
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-64 flex-col bg-white border-l border-gray-200 transition-transform duration-300 ease-in-out lg:left-0 lg:right-auto lg:border-r lg:border-l-0",
          sidebarOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0",
          className
        )}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
          <div className="flex items-center">
            <Image
              src="https://pakwakeels.s3.ap-south-1.amazonaws.com/logo.png"
              alt="Logo"
              width={120}
              height={40}
              className="object-contain"
            />
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {sidebarConfig.sidebarItems.map((item) => (
            <SidebarItemComponent key={item.title} item={item} />
          ))}
        </nav>
        
        <div className="lg:hidden border-t border-gray-200 p-4">
          <div className="flex items-center space-x-3 mb-3">
            <Avatar>
              <AvatarImage src="/placeholder-avatar.jpg" alt="Kamran Haider" />
              <AvatarFallback>KH</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                Kamran Haider
              </p>
              <p className="text-xs text-gray-500 truncate">Criminal Lawyer</p>
            </div>
          </div>
          <Button
            variant="ghost"
            className="w-full justify-start text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  );
};
