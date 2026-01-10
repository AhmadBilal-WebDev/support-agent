"use client";

import { Sidebar } from "@/components/Dashboard/sidebarlayout";
import { TopNavigation } from "../../components/Dashboard/topNavigation";
import { useState } from "react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
   const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar  sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="flex flex-col flex-1 w-full lg:ml-64">
        <TopNavigation title="Dashboard" setSidebarOpen={setSidebarOpen} />

        <main className="flex-1 overflow-y-auto bg-[#F9F9F9]">
          <div className="w-full min-h-full">
            <div className="  max-w-full px-2">{children}</div>
          </div>
        </main>
      </div>
    </div>
  );
}
