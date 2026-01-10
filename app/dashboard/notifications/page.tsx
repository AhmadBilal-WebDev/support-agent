"use client";

import { useState } from "react";
import { DashboardOverview } from "@/components/Dashboard/dashbaodoverview";
import { NotificationsList } from "@/components/Dashboard/notificationlist";
import { NotificationTabs } from "@/components/Dashboard/notificationtabs";
import { useNotifications } from "@/hooks/notificationhook";

export default function NotificationsPage() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const { notifications, isLoading, error } = useNotifications();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-lg">Loading notifications...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-red-500">Error loading notifications: {error}</div>
      </div>
    );
  }

  const filteredNotifications =
    activeTab === "all"
      ? notifications
      : notifications.filter((notification) => notification.type === activeTab);

  return (
    <div className="container py-4 px-2 space-y-6">
      {/* Header */}
      <DashboardOverview
        title="Notifications"
        description="Stay updated with your latest activities"
        showButton={false}
      />

      {/* Notification Tabs */}
      <NotificationTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        notifications={notifications}
      />

      {/* Notifications List */}
      <NotificationsList
        notifications={filteredNotifications}
        activeTab={activeTab}
      />
    </div>
  );
}
