import { useMemo } from "react";
import { useCommonFilters } from "./useCommonfilters";

interface Booking {
  id: string;
  clientName: string;
  clientEmail: string;
  caseType: string;
  status: string;
  dateTime?: string;
  createdAt?: string;
}
const BOOKING_FILTER_CONFIGS = [
  {
    id: "timeRange",
    label: "Time Range",
    options: [
      { value: "all", label: "All Time" },
      { value: "today", label: "Today" },
      { value: "yesterday", label: "Yesterday" },
      { value: "thisweek", label: "This Week" },
      { value: "lastweek", label: "Last Week" },
      { value: "thismonth", label: "This Month" },
      { value: "lastmonth", label: "Last Month" },
    ],
  },
  {
    id: "status",
    label: "Status",
    options: [
      { value: "all", label: "All Status" },
      { value: "pending", label: "Pending" },
      { value: "confirmed", label: "Confirmed" },
      { value: "completed", label: "Completed" },
      { value: "cancelled", label: "Cancelled" },
    ],
  },
  {
    id: "caseType",
    label: "Case Type",
    options: [
      { value: "all", label: "All Case Type" },
      { value: "Criminal Defence", label: "Criminal Defence" },
      { value: "Family Law", label: "Family Law" },
      { value: "Corporate Law", label: "Corporate Law" },
      { value: "Property Law", label: "Property Law" },
    ],
  },
];
const isDateInRange = (bookingDate: string | Date, filter: string) => {
  if (filter === "all") {
    return true;
  }
  const now = new Date();
  const booking = new Date(bookingDate);

  switch (filter) {
    case "today":
      return booking.toDateString() === now.toDateString();

    case "yesterday":
      const yesterday = new Date(now);
      yesterday.setDate(now.getDate() - 1);
      return booking.toDateString() === yesterday.toDateString();

    case "thisweek":
      const startOfWeek = new Date(now);
      startOfWeek.setDate(now.getDate() - now.getDay());
      startOfWeek.setHours(0, 0, 0, 0);
      return booking >= startOfWeek && booking <= now;

    case "lastweek":
      const lastWeekStart = new Date(now);
      lastWeekStart.setDate(now.getDate() - now.getDay() - 7);
      lastWeekStart.setHours(0, 0, 0, 0);
      const lastWeekEnd = new Date(lastWeekStart);
      lastWeekEnd.setDate(lastWeekStart.getDate() + 6);
      lastWeekEnd.setHours(23, 59, 59, 999);
      return booking >= lastWeekStart && booking <= lastWeekEnd;

    case "thismonth":
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      return booking >= startOfMonth && booking <= now;

    case "lastmonth":
      const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      const lastMonthEnd = new Date(
        now.getFullYear(),
        now.getMonth(),
        0,
        23,
        59,
        59,
        999
      );
      return booking >= lastMonthStart && booking <= lastMonthEnd;

    default:
      return true;
  }
};

export const useBookingFilters = (bookings: Booking[]) => {
  const {
    filters,
    searchTerm,
    filterConfigs,
    handleFilterChange,
    handleSearchChange,
    getActiveFiltersCount,
    hasActiveFilters,
  } = useCommonFilters({
    initialFilters: {
      timeRange: "all",
      status: "all",
      caseType: "all",
    },
    filterConfigs: BOOKING_FILTER_CONFIGS,
  });

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const matchesSearch =
        !searchTerm ||
        booking.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.clientEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.caseType.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        filters.status === "all" ||
        booking.status.toLowerCase() === filters.status.toLowerCase();

      const matchesCaseType =
        filters.caseType === "all" || booking.caseType === filters.caseType;
      const matchesTimeRange = isDateInRange(
        booking.dateTime || booking.createdAt || new Date(),
        filters.timeRange
      );

      return (
        matchesSearch && matchesStatus && matchesCaseType && matchesTimeRange
      );
    });
  }, [bookings, searchTerm, filters]);

  return {
    filters,
    searchTerm,
    filterConfigs,
    filteredBookings,
    handleFilterChange,
    handleSearchChange,
    getActiveFiltersCount,
    hasActiveFilters,
  };
};
