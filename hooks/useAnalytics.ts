"use client";
import { useState, useEffect } from "react";
export interface AnalyticsStats {
  thisWeekCases: number;
  casesThisMonth: number;
  newConsultations: number;
  totalRevenue: number;
}
export interface EarningsData {
  month: string;
  thisWeekPayments: number;
  lastWeekPayments: number;
}
export interface CaseDistribution {
  name: string;
  value: number;
  percentage: number;
  color: string;
}
export interface TopCity {
  name: string;
  clients: number;
  rank: number;
}
export interface Transaction {
  id: string;
  clientName: string;
  caseType: string;
  courtName: string;
  date: string;
  amount: string;
  status: "Paid" | "Pending" | "Overdue";
}
export interface AnalyticsData {
  stats: AnalyticsStats;
  earningsData: EarningsData[];
  caseDistribution: CaseDistribution[];
  topCities: TopCity[];
  clientRetentionRate: number;
  retentionTrend: "up" | "down" | "stable";
  courtAttendanceRate: number;
  attendanceTrend: "up" | "down" | "stable";
  recentTransactions: Transaction[];
}
export const useAnalytics = () => {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>({
    stats: {
      thisWeekCases: 12,
      casesThisMonth: 48,
      newConsultations: 92,
      totalRevenue: 8524000,
    },
    earningsData: [
      { month: "Jan", thisWeekPayments: 3000, lastWeekPayments: 2500 },
      { month: "Feb", thisWeekPayments: 4500, lastWeekPayments: 3200 },
      { month: "Mar", thisWeekPayments: 1200, lastWeekPayments: 1800 },
      { month: "Apr", thisWeekPayments: 1500, lastWeekPayments: 2200 },
      { month: "May", thisWeekPayments: 6800, lastWeekPayments: 5500 },
      { month: "Jun", thisWeekPayments: 2800, lastWeekPayments: 3100 },
      { month: "Jul", thisWeekPayments: 4200, lastWeekPayments: 3800 },
    ],
    caseDistribution: [
      {
        name: "Family & matrimonial",
        value: 189,
        percentage: 35,
        color: "#10b981",
      },
      {
        name: "Criminal & defence",
        value: 145,
        percentage: 27,
        color: "#3b82f6",
      },
      {
        name: "Property & real estate",
        value: 98,
        percentage: 18,
        color: "#f59e0b",
      },
      {
        name: "Business & tax law",
        value: 76,
        percentage: 14,
        color: "#ef4444",
      },
      {
        name: "Immigration law & civil law",
        value: 32,
        percentage: 6,
        color: "#8b5cf6",
      },
    ],
    topCities: [
      { name: "Karachi", clients: 95, rank: 1 },
      { name: "Faisalabad", clients: 78, rank: 2 },
      { name: "Multan", clients: 65, rank: 3 },
      { name: "Lahore", clients: 54, rank: 4 },
      { name: "Hyderabad", clients: 43, rank: 5 },
    ],
    clientRetentionRate: 78,
    retentionTrend: "up",
    courtAttendanceRate: 42,
    attendanceTrend: "up",
    recentTransactions: [
      {
        id: "CS-2024-001",
        clientName: "Sarah Ahmed",
        caseType: "Civil",
        courtName: "High Court Lahore",
        date: "Dec 15, 2024",
        amount: "15,000 PKR",
        status: "Paid",
      },
      {
        id: "CS-2024-002",
        clientName: "Umar Khan",
        caseType: "Criminal",
        courtName: "High Court Lahore",
        date: "Dec 14, 2024",
        amount: "20,000 PKR",
        status: "Paid",
      },
      {
        id: "CS-2024-003",
        clientName: "Ahmad Bilal",
        caseType: "Civil",
        courtName: "High Court Lahore",
        date: "Dec 13, 2024",
        amount: "18,000 PKR",
        status: "Pending",
      },
      {
        id: "CS-2024-004",
        clientName: "Kashan Haider",
        caseType: "Civil",
        courtName: "High Court Lahore",
        date: "Dec 12, 2024",
        amount: "15,000 PKR",
        status: "Paid",
      },
      {
        id: "CS-2024-005",
        clientName: "Farman Haider",
        caseType: "Civil",
        courtName: "High Court Lahore",
        date: "Dec 11, 2024",
        amount: "12,000 PKR",
        status: "Pending",
      },
    ],
  });

  const [dateRange, setDateRange] = useState("monthly");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadAnalyticsData = async () => {
      try {
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setIsLoading(false);
      }
    };
    loadAnalyticsData();
  }, [dateRange]);

  return {
    analyticsData,
    isLoading,
    error,
    dateRange,
    setDateRange,
  };
};
