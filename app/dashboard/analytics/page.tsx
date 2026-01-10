"use client";

import { DashboardOverview } from "@/components/Dashboard/dashbaodoverview";
import { AnalyticsStats } from "@/components/Dashboard/utils/AnalyticsStats";
import { EarningsChart } from "@/components/Dashboard/Analytics/EarningsChart";
import { CaseDistributionChart } from "@/components/Dashboard/Analytics/CaseDistributionChart";
import { TopCitiesTable } from "@/components/Dashboard/Analytics/TopCitiesTable";
import { ClientRetentionCard } from "@/components/Dashboard/Analytics/ClientRetentionCard";
import { CourtAttendanceCard } from "@/components/Dashboard/Analytics/CourtAttendanceCard";
import { useAnalytics } from "@/hooks/useAnalytics";
import { RecentBookings } from "@/components/Dashboard/recentBooking";
import { transactionColumns } from "@/components/Dashboard/utils/transactionColumns";
import { getAnalyticsStatsConfig } from "@/components/Dashboard/utils/statsCardsConfig";

export default function AnalyticsPage() {
  const { analyticsData, isLoading, error, dateRange, setDateRange } =
    useAnalytics();
  const statsCards = getAnalyticsStatsConfig(analyticsData.stats);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-lg">Loading analytics...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-red-500">Error loading analytics: {error}</div>
      </div>
    );
  }

  return (
    <div className="container py-4 px-2 space-y-6">
      <DashboardOverview
        title="Analytics & Insights"
        description="Track and analyze your law practice trends"
        showButton={false}
      />
      <AnalyticsStats stats={statsCards} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <EarningsChart
            data={analyticsData.earningsData}
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
          />
        </div>
        <div className="lg:col-span-1">
          <CaseDistributionChart data={analyticsData.caseDistribution} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <TopCitiesTable cities={analyticsData.topCities} />
        </div>
        <div className="lg:col-span-1">
          <ClientRetentionCard
            retentionRate={analyticsData.clientRetentionRate}
            trend={analyticsData.retentionTrend}
          />
        </div>
        <div className="lg:col-span-1">
          <CourtAttendanceCard
            attendanceRate={analyticsData.courtAttendanceRate}
            trend={analyticsData.attendanceTrend}
          />
        </div>
      </div>

      <RecentBookings
      bookings={analyticsData.recentTransactions}
      title="Recent Transactions"
      columns={transactionColumns}
      />
    </div>
  );
}
