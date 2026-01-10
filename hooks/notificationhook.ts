"use client";

import { useState, useEffect } from "react";

export interface NotificationItem {
  id: string;
  type: "booking" | "payment" | "reminder" | "message" | "court";
  title: string;
  description: string;
  time: string;
  caseNumber?: string;
  isRead: boolean;
}

export const useNotifications = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setIsLoading(true);
        const mockNotifications: NotificationItem[] = [
          {
            id: "1",
            type: "booking",
            title: "New booking from Ali Khan for Family Case",
            description:
              "Divorce consultation scheduled for tomorrow at 2:00 PM",
            time: "2 hours ago",
            isRead: false,
          },
          {
            id: "2",
            type: "payment",
            title: "PKR 25,000 payment received",
            description:
              "Payment from Fatima Sheikh for Property Law consultation",
            time: "2 hours ago",
            isRead: false,
          },
          {
            id: "3",
            type: "reminder",
            title: "Court hearing tomorrow at 10:00 AM",
            description: "Criminal Defense hearing at District Court",
            time: "2 hours ago",
            caseNumber: "Case #2024-CR-001",
            isRead: false,
          },
          {
            id: "4",
            type: "reminder",
            title: "Court hearing tomorrow at 10:00 AM",
            description: "Criminal Defense hearing at District Court",
            time: "2 hours ago",
            caseNumber: "Case #2024-CR-001",
            isRead: false,
          },
          {
            id: "5",
            type: "payment",
            title: "PKR 25,000 payment received",
            description:
              "Payment from Fatima Sheikh for Property Law consultation",
            time: "2 hours ago",
            isRead: false,
          },
          {
            id: "6",
            type: "reminder",
            title: "Court hearing tomorrow at 10:00 AM",
            description: "Criminal Defense hearing at District Court",
            time: "2 hours ago",
            caseNumber: "Case #2024-CR-001",
            isRead: false,
          },
          {
            id: "7",
            type: "payment",
            title: "PKR 25,000 payment received",
            description:
              "Payment from Fatima Sheikh for Property Law consultation",
            time: "2 hours ago",
            isRead: false,
          },
          {
            id: "8",
            type: "reminder",
            title: "Court hearing tomorrow at 10:00 AM",
            description: "Criminal Defense hearing at District Court",
            time: "2 hours ago",
            caseNumber: "Case #2024-CR-001",
            isRead: false,
          },
          {
            id: "9",
            type: "reminder",
            title: "Court hearing tomorrow at 10:00 AM",
            description: "Criminal Defense hearing at District Court",
            time: "2 hours ago",
            caseNumber: "Case #2024-CR-001",
            isRead: false,
          },
          {
            id: "10",
            type: "payment",
            title: "PKR 25,000 payment received",
            description:
              "Payment from Fatima Sheikh for Property Law consultation",
            time: "2 hours ago",
            isRead: false,
          },
          {
            id: "11",
            type: "reminder",
            title: "Court hearing tomorrow at 10:00 AM",
            description: "Criminal Defense hearing at District Court",
            time: "2 hours ago",
            caseNumber: "Case #2024-CR-001",
            isRead: false,
          },
          {
            id: "12",
            type: "reminder",
            title: "Court hearing tomorrow at 10:00 AM",
            description: "Criminal Defense hearing at District Court",
            time: "2 hours ago",
            caseNumber: "Case #2024-CR-001",
            isRead: false,
          },
          {
            id: "13",
            type: "message",
            title: "Court hearing tomorrow at 10:00 AM",
            description: "Criminal Defense hearing at District Court",
            time: "2 hours ago",
            caseNumber: "Case #2024-CR-001",
            isRead: false,
          },
        ];
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setNotifications(mockNotifications);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setIsLoading(false);
      }
    };

    fetchNotifications();
  }, []);
  const markAsRead = (notificationId: string) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === notificationId
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };
  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({ ...notification, isRead: true }))
    );
  };
  return {
    notifications,
    isLoading,
    error,
    markAsRead,
    markAllAsRead,
  };
};
