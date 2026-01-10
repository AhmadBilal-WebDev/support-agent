import { useState, useMemo } from "react";
import { useCommonFilters } from "./useCommonFilters";

interface Case {
  id: string;
  client: string;
  caseType: string;
  court: string;
  status: string;
  lastHearing: string;
  nextHearing: string;
}

const FILTER_CONFIGS = [
  {
    id: "timeRange",
    label: "Time Range",
    options: [
      { value: "all", label: "All Time" },
      { value: "today", label: "Today" },
      { value: "yesterday", label: "Yesterday" },
      { value: "lastweek", label: "Last Week" },
      { value: "lastmonth", label: "Last Month" },
      { value: "thisweek", label: "This Week" },
      { value: "thismonth", label: "This Month" },
    ],
  },
  {
    id: "status",
    label: "Status",
    options: [
      { value: "all", label: "All Status" },
      { value: "pending", label: "Pending" },
      { value: "active", label: "Active" },
      { value: "closed", label: "Closed" },
    ],
  },
  {
    id: "caseType",
    label: "Case Type",
    options: [
      { value: "all", label: "All Case Type" },
      { value: "civil", label: "Civil" },
      { value: "criminal", label: "Criminal" },
      { value: "family", label: "Family" },
    ],
  },
];

export const useCaseHistory = (cases: Case[]) => {
  const {
    filters,
    searchTerm,
    filterConfigs,
    handleFilterChange,
    handleSearchChange,
    resetFilters,
    getActiveFiltersCount,
    hasActiveFilters,
  } = useCommonFilters({
    initialFilters: {
      timeRange: "all",
      status: "all",
      caseType: "all",
    },
    filterConfigs: FILTER_CONFIGS,
  });

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "active":
        return "bg-green-100 text-green-800 border-green-200";
      case "closed":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const filteredCases = useMemo(() => {
    return cases.filter((caseItem) => {
      const matchesSearch =
        !searchTerm ||
        caseItem.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
        caseItem.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        caseItem.court.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        filters.status === "all" || 
        caseItem.status.toLowerCase() === filters.status;
      const matchesCaseType =
        filters.caseType === "all" ||
        caseItem.caseType.toLowerCase() === filters.caseType;

      const matchesTimeRange = filters.timeRange === "all" || true;

      return matchesSearch && matchesStatus && matchesCaseType && matchesTimeRange;
    });
  }, [cases, searchTerm, filters]);

  return {
    filters,
    searchTerm,
    filterConfigs,
    filteredCases,
    handleFilterChange,
    handleSearchChange,
    resetFilters,
    getActiveFiltersCount,
    hasActiveFilters,
    getStatusColor,
  };
};