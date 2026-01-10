"use client";

import { useState, useMemo } from "react";

interface Lawyer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  lawyerLicenseNumber: string;
  status: string;
  createdAt: string;
  [key: string]: any;
}

export const useLawyerFilters = (lawyers: Lawyer[]) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateRangeFilter, setDateRangeFilter] = useState("all");

  const filteredLawyers = useMemo(() => {
    return lawyers.filter((lawyer) => {
      const matchesSearch =
        searchQuery === "" ||
        lawyer.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lawyer.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lawyer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lawyer.lawyerLicenseNumber
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || lawyer.status === statusFilter;
      const lawyerDate = new Date(lawyer.createdAt);
      const now = new Date();
      let matchesDateRange = true;

      if (dateRangeFilter !== "all") {
        const diffTime = now.getTime() - lawyerDate.getTime();
        const diffDays = diffTime / (1000 * 60 * 60 * 24);

        switch (dateRangeFilter) {
          case "today":
            matchesDateRange = diffDays < 1;
            break;
          case "week":
            matchesDateRange = diffDays <= 7;
            break;
          case "month":
            matchesDateRange = diffDays <= 30;
            break;
          case "quarter":
            matchesDateRange = diffDays <= 90;
            break;
          case "year":
            matchesDateRange = diffDays <= 365;
            break;
        }
      }

      return matchesSearch && matchesStatus && matchesDateRange;
    });
  }, [lawyers, searchQuery, statusFilter, dateRangeFilter]);

  return {
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    dateRangeFilter,
    setDateRangeFilter,
    filteredLawyers,
  };
};
