"use client";

import { ClientLocations } from "@/components/Dashboard/ClientLocation";
import { DashboardOverview } from "@/components/Dashboard/dashbaodoverview";
import { NotificationsReminders } from "@/components/Dashboard/notificationdahsboard";
import { RecentBookings } from "@/components/Dashboard/recentBooking";
import { AnalyticsStats } from "@/components/Dashboard/utils/AnalyticsStats";
import { useDashboard } from "@/hooks/dashboard1hooks";
import { useBookingManagement } from "@/hooks/useBookingManagement";
import { bookingColumns } from "@/components/Dashboard/utils/bookingColumns";
import { getDashboardStatsConfig } from "@/components/Dashboard/utils/statsCardsConfig";
import { useRouter } from "next/navigation";

const DashboardPage = () => {
  const router = useRouter();
  const {
    stats,
    recentBookings,
    notifications,
    clientLocations,
    isLoading,
    error,
  } = useDashboard();
  const { bookings } = useBookingManagement();
  const statsCards = getDashboardStatsConfig(stats);

  const handleViewBooking = () => {
    router.push("/dashboard/booking");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-lg">Loading dashboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-red-500">Error loading dashboard: {error}</div>
      </div>
    );
  }

  return (
    <div className="container  py-4 px-2 space-y-6 ">
      {/* Dashboard Header */}
      <DashboardOverview
        title="Dashboard Overview"
        description="Welcome back! Here's what's happening with your practice today"
        showButton={false}
      />

      {/* Stats Cards */}
      <AnalyticsStats stats={statsCards} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ClientLocations locations={clientLocations} />
        </div>
        <div className="lg:col-span-1">
          <NotificationsReminders notifications={notifications} />
        </div>
      </div>

      {/* Recent Bookings */}
      <RecentBookings
        bookings={
          bookings.filter((booking) => booking.status !== "cancelled") as any
        }
        title="Recent Bookings"
        columns={bookingColumns(handleViewBooking)}
      />
    </div>
  );
};

export default DashboardPage;
