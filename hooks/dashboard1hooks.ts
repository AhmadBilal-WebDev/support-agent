"use client";

import { useState, useEffect } from "react";

export interface DashboardStats {
  todayLawyers: number;
  totalClients: number;
  totalCases: number;
  monthlyRevenue: number;
}

export interface Notification {
  id: string;
  type: "booking" | "payment" | "message" | "reminder";
  title: string;
  time: string;
  color: string;
  description: string;
  isRead: boolean;
  caseNumber?: string;
}

export interface Booking {
  id: string;
  clientName: string;
  clientImage: string;
  caseType: string;
  date: string;
  status: "pending" | "confirmed" | "completed";
}

export interface ClientLocation {
  id: string;
  name: string;
  image: string;
  city: string;
  coordinates: [number, number];
}

export const useDashboard = () => {
  const [stats, setStats] = useState<DashboardStats>({
    todayLawyers: 12,
    totalClients: 8,
    totalCases: 2,
    monthlyRevenue: 245000,
  });

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "booking",
      title: "New booking from Ali Khan ",
      description: "Divorce consultation scheduled for tomorrow at 2:00 PM",
      time: "2 hours ago",
      isRead: false,
      color: "blue",
    },
    {
      id: "2",
      type: "payment",
      title: "PKR 25,000 payment received",
      description: "Payment from Fatima Sheikh for Property Law consultation",
      time: "2 hours ago",
      isRead: false,
      color: "green",
    },
    {
      id: "3",
      type: "reminder",
      title: "Court hearing tomorrow ",
      description: "Criminal Defense hearing at District Court",
      time: "2 hours ago",
      caseNumber: "Case #2024-CR-001",
      isRead: false,
      color: "yellow",
    },
    {
      id: "4",
      type: "message",
      title: "Court hearing tomorrow ",
      description: "Criminal Defense hearing at District Court",
      time: "2 hours ago",
      caseNumber: "Case #2024-CR-001",
      isRead: false,
      color: "gray",
    },
    {
      id: "5",
      type: "payment",
      title: "PKR 25,000 payment received",
      description: "Payment from Fatima Sheikh for Property Law consultation",
      time: "2 hours ago",
      isRead: false,
      color: "green",
    },
  ]);

  const [recentBookings, setRecentBookings] = useState<Booking[]>([
    {
      id: "1",
      clientName: "Aamna Khan",
      clientImage: "/avatars/aamna.jpg",
      caseType: "Criminal Defence",
      date: "Jan 10, 2024",
      status: "pending",
    },
    {
      id: "2",
      clientName: "Shehzady",
      clientImage: "/avatars/shehzady.jpg",
      caseType: "Family Law",
      date: "Dec 14, 2023",
      status: "confirmed",
    },
    {
      id: "3",
      clientName: "Ranad Malik",
      clientImage: "/avatars/ranad.jpg",
      caseType: "Property Law",
      date: "Jan 08, 2024",
      status: "completed",
    },
    {
      id: "4",
      clientName: "Rashm Haider",
      clientImage: "/avatars/rashm.jpg",
      caseType: "Employment Law",
      date: "Jan 05, 2024",
      status: "pending",
    },
    {
      id: "5",
      clientName: "Chaudhry Umair",
      clientImage: "/avatars/chaudhry.jpg",
      caseType: "Criminal Defence",
      date: "Jan 04, 2024",
      status: "confirmed",
    },
    {
      id: "6",
      clientName: "Muhammad Umair",
      clientImage: "/avatars/muhammad.jpg",
      caseType: "Criminal Defence",
      date: "Jan 01, 2024",
      status: "pending",
    },
  ]);

  const [clientLocations, setClientLocations] = useState<ClientLocation[]>([
    {
      id: "1",
      name: "Ahmad Ali",
      image: "/avatars/ahmad.jpg",
      city: "Lahore",
      coordinates: [31.5204, 74.3587],
    },
    {
      id: "2",
      name: "Sara Khan",
      image: "/avatars/sara.jpg",
      city: "Karachi",
      coordinates: [24.8607, 67.0011],
    },
    {
      id: "3",
      name: "Ali Raza",
      image: "/avatars/ali.jpg",
      city: "Islamabad",
      coordinates: [33.6844, 73.0479],
    },
  ]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIsLoading(false);
      } catch (err) {
        setError("Failed to load dashboard data");
        setIsLoading(false);
      }
    };
    loadDashboardData();
  }, []);

  return {
    stats,
    notifications,
    recentBookings,
    clientLocations,
    isLoading,
    error,
    setStats,
    setNotifications,
    setRecentBookings,
    setClientLocations,
  };
};
