"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useBookingManagement } from "@/hooks/useBookingManagement";
import { BookingDetailsModal } from "@/components/Dashboard/BookingDetailsModal";
import { DynamicTable } from "@/components/Dashboard/utils/Table";
import { DashboardOverview } from "@/components/Dashboard/dashbaodoverview";
import { useBookingFilters } from "@/hooks/useBookingFilters";
import { CommonFilters } from "@/components/Dashboard/utils/CommonFiltedashbaord";
import { bookingColumns } from "@/components/Dashboard/utils/bookingColumns";
import { useRouter } from "next/navigation";
import { Pagination } from "@/components/Dashboard/utils/pagination";
import SelectUserChat from "@/components/Dashboard/SelectUserChat";
import ChatMessages from "../ChatMessages";
import { contactUserChat, User } from "@/hooks/userContact";

export default function BookingsPage() {
  const { bookings, stats, isLoading, error, updateBookingStatus, addBooking } =
    useBookingManagement();
  const router = useRouter();
  const {
    filters,
    searchTerm,
    filterConfigs,
    filteredBookings,
    handleFilterChange,
    handleSearchChange,
  } = useBookingFilters(bookings);

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // const [selectedBooking, setSelectedBooking] = useState(null);
  // const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  // const handleViewBooking = (booking: any) => {
  //   setSelectedBooking(booking);
  //   setIsDetailsModalOpen(true);
  // };

  // const handleAddBooking = () => {
  //   router.push("/lawyers");
  // };

  // const handleStatusUpdate = (id: any, status: any) => {
  //   updateBookingStatus(id, status);
  // };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-lg">Loading bookings...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-red-500">Error loading bookings: {error}</div>
      </div>
    );
  }

  return (
    // <div className="container bg-red-500 py-4 px-2 space-y-6 ">
    //   {/* Header */}
    //   {/* <DashboardOverview
    //     title="Bookings Management"
    //     description="View and manage all client bookings efficiently"
    //     showButton={true}
    //     buttonText="Add Booking"
    //     buttonIcon={<Plus className="h-4 w-4 mr-2" />}
    //     handleClick={handleAddBooking}
    //   /> */}
    //   {/* Filters */}
    //   {/* <CommonFilters
    //     filters={filters}
    //     searchTerm={searchTerm}
    //     filterConfigs={filterConfigs}
    //     onFilterChange={handleFilterChange}
    //     onSearchChange={handleSearchChange}
    //     showSearch={true}
    //     searchPlaceholder="Search by client name, email, or case type..."
    //     resetButtonText="Reset Filters"
    //   /> */}
    //   {/* Bookings Table */}
    //   {/* <DynamicTable
    //     data={filteredBookings}
    //     columns={bookingColumns(handleViewBooking)}
    //     rowKey={(row) => row.id}
    //     color="bg-white"
    //   /> */}

    //   {/* Pagination */}
    //   {/* <Pagination flterContent={filteredBookings} Lenght={bookings} /> */}

    //   {/* Modals */}
    //   {/* <BookingDetailsModal
    //     booking={selectedBooking}
    //     isOpen={isDetailsModalOpen}
    //     onClose={() => {
    //       setIsDetailsModalOpen(false);
    //       setSelectedBooking(null);
    //     }}
    //     onStatusUpdate={handleStatusUpdate}
    //   /> */}
    // </div>

    <div className="py-3 space-y-6">
      <div className="w-full flex space-x-1">
        <div className="flex flex-row p-[20px] max-h-[875px] w-[354px] bg-[#FFFFFF] border-[1px] border-[#E2E8F0] rounded-[12px]">
          <SelectUserChat
            users={contactUserChat}
            selectedUser={selectedUser}
            onSelectUser={setSelectedUser}
          />
        </div>
        <div className="h-[calc(100vh-88px)] w-full">
          <ChatMessages selectedUser={selectedUser} />
        </div>
      </div>
    </div>
  );
}
