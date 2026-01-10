"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export const useSidebar = () => {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const pathname = usePathname();
  const toggleSubmenu = (title: string) => {
    setExpandedItems((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  const isSubmenuExpanded = (title: string) => {
    return expandedItems.includes(title);
  };

  const isActiveRoute = (href: string) => {
    return pathname === href;
  };

  return {
    expandedItems,
    pathname,
    toggleSubmenu,
    isSubmenuExpanded,
    isActiveRoute,
  };
};
