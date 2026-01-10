import { useState, useEffect } from "react";

export interface BookingManagement {
  id: string;
  clientName: string;
  clientEmail: string;
  clientImage: string;
  phone: string;
  city: string;
  caseType: string;
  date: string;
  time: string;
  duration: string;
  fee: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  caseDescription: string;
  communicationHistory: string[];
}

export interface BookingStats {
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  completedBookings: number;
}

export const useBookingManagement = () => {
  const [bookings, setBookings] = useState<BookingManagement[]>([
    {
      id: "1",
      clientName: "John Smith",
      clientEmail: "johnsmith@gmail.com",
      clientImage: "/avatars/john.jpg",
      phone: "+92 300 1234567",
      city: "Karachi",
      caseType: "Criminal Defence",
      date: "Jan 15, 2024",
      time: "10:00 AM",
      duration: "1 hour",
      fee: "PKR 15,000",
      status: "pending",
      caseDescription:
        "Client requires consultation regarding divorce proceedings and child custody arrangements...",
      communicationHistory: [
        "Initial booking request submitted",
        "Lawyer assigned",
        "Payment confirmation received",
      ],
    },
    {
      id: "2",
      clientName: "Sarah Ahmed",
      clientEmail: "sarah@gmail.com",
      clientImage: "/avatars/sarah.jpg",
      phone: "+92 301 7654321",
      city: "Lahore",
      caseType: "Family Law",
      date: "Jan 16, 2024",
      time: "2:30 PM",
      duration: "30 minutes",
      fee: "PKR 12,000",
      status: "confirmed",
      caseDescription: "Property dispute consultation needed...",
      communicationHistory: ["Booking confirmed", "Consultation scheduled"],
    },
  ]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const stats: BookingStats = {
    totalBookings: bookings.length,
    pendingBookings: bookings.filter((b) => b.status === "pending").length,
    confirmedBookings: bookings.filter((b) => b.status === "confirmed").length,
    completedBookings: bookings.filter((b) => b.status === "completed").length,
  };

  const updateBookingStatus = (
    id: string,
    status: BookingManagement["status"]
  ) => {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === id ? { ...booking, status } : booking
      )
    );
  };

  const addBooking = (newBooking: Omit<BookingManagement, "id">) => {
    const booking: BookingManagement = {
      ...newBooking,
      id: Date.now().toString(),
    };
    setBookings((prev) => [booking, ...prev]);
  };

  return {
    bookings,
    stats,
    isLoading,
    error,
    updateBookingStatus,
    addBooking,
  };
};
