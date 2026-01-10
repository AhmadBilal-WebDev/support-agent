"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Phone, 
  MapPin, 
  Calendar, 
  Clock, 
  CreditCard, 
  FileText, 
  MessageSquare,
  X
} from "lucide-react";
import { BookingManagement } from "@/hooks/useBookingManagement";

interface BookingDetailsModalProps {
  booking: BookingManagement | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusUpdate: (id: string, status: BookingManagement["status"]) => void;
}

export const BookingDetailsModal = ({
  booking,
  isOpen,
  onClose,
  onStatusUpdate,
}: BookingDetailsModalProps) => {
  if (!booking) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-orange-100 text-orange-800";
      case "confirmed":
        return "bg-green-100 text-green-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-0 gap-0 sm:rounded-lg w-full sm:max-w-2xl">
        <DialogHeader className="sticky top-0 z-10 bg-white border-b px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-lg sm:text-xl font-bold">
              Booking Details
            </DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 sm:hidden"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-4 sm:space-y-6 p-4 sm:p-6">
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-base sm:text-lg font-semibold">Client Information</h3>
            <div className="flex items-start space-x-3 sm:space-x-4">
              <Avatar className="w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0">
                <AvatarImage src={booking.clientImage} alt={booking.clientName} />
                <AvatarFallback className="text-sm sm:text-base">
                  {booking.clientName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-base sm:text-lg truncate">
                  {booking.clientName}
                </h4>
                <p className="text-sm sm:text-base text-gray-600 truncate">
                  {booking.clientEmail}
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center mt-2 space-y-1 sm:space-y-0 sm:space-x-4">
                  <div className="flex items-center text-xs sm:text-sm text-gray-600">
                    <Phone className="h-3 w-3 sm:h-4 sm:w-4 mr-1 flex-shrink-0" />
                    <span className="truncate">{booking.phone}</span>
                  </div>
                  <div className="flex items-center text-xs sm:text-sm text-gray-600">
                    <MapPin className="h-3 w-3 sm:h-4 sm:w-4 mr-1 flex-shrink-0" />
                    <span className="truncate">{booking.city}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-base sm:text-lg font-semibold">Booking Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-1 sm:space-y-2 p-3 bg-gray-50 rounded-lg">
                <p className="text-xs sm:text-sm text-gray-600">Case Type</p>
                <p className="font-medium text-sm sm:text-base">{booking.caseType}</p>
              </div>
              <div className="space-y-1 sm:space-y-2 p-3 bg-gray-50 rounded-lg">
                <p className="text-xs sm:text-sm text-gray-600">Status</p>
                <Badge className={`${getStatusColor(booking.status)} text-xs sm:text-sm`}>
                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                </Badge>
              </div>
              <div className="space-y-1 sm:space-y-2 p-3 bg-gray-50 rounded-lg">
                <p className="text-xs sm:text-sm text-gray-600">Date & Time</p>
                <div className="flex items-center">
                  <Calendar className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2 flex-shrink-0" />
                  <span className="font-medium text-xs sm:text-sm truncate">
                    {booking.date} - {booking.time}
                  </span>
                </div>
              </div>
              <div className="space-y-1 sm:space-y-2 p-3 bg-gray-50 rounded-lg">
                <p className="text-xs sm:text-sm text-gray-600">Duration</p>
                <div className="flex items-center">
                  <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2 flex-shrink-0" />
                  <span className="font-medium text-xs sm:text-sm">{booking.duration}</span>
                </div>
              </div>
              <div className="space-y-1 sm:space-y-2 p-3 bg-gray-50 rounded-lg sm:col-span-2">
                <p className="text-xs sm:text-sm text-gray-600">Fee</p>
                <div className="flex items-center">
                  <CreditCard className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2 flex-shrink-0" />
                  <span className="font-medium text-sm sm:text-base">{booking.fee}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-base sm:text-lg font-semibold">Case Description</h3>
            <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                {booking.caseDescription}
              </p>
            </div>
          </div>
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-base sm:text-lg font-semibold">Communication History</h3>
            <div className="space-y-2">
              {booking.communicationHistory.map((item, index) => (
                <div 
                  key={index} 
                  className="flex items-start space-x-2 p-2 bg-gray-50 rounded-lg"
                >
                  <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                  <span className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="sticky bottom-0 left-0 right-0 bg-white border-t pt-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:static sm:border-t-0">
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 pb-4 sm:pb-0">
              {booking.status === "pending" && (
                <Button
                  onClick={() => onStatusUpdate(booking.id, "confirmed")}
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-sm"
                  size="sm"
                >
                  Confirm Booking
                </Button>
              )}
              {booking.status === "confirmed" && (
                <Button
                  onClick={() => onStatusUpdate(booking.id, "completed")}
                  className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-sm"
                  size="sm"
                >
                  Mark Complete
                </Button>
              )}
              {(booking.status === "pending" || booking.status === "confirmed") && (
                <Button
                  variant="outline"
                  onClick={() => onStatusUpdate(booking.id, "cancelled")}
                  className="w-full sm:w-auto text-red-600 border-red-200 hover:bg-red-50 text-sm"
                  size="sm"
                >
                  Cancel
                </Button>
              )}
              <Button 
                variant="outline" 
                className="w-full sm:w-auto text-sm"
                size="sm"
              >
                Reschedule
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};