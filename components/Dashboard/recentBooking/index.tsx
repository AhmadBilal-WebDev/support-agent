import { Booking } from "@/hooks/dashboard1hooks";
import { DynamicTable } from "../utils/Table";
import { BookingManagement } from "@/hooks/useBookingManagement";

interface RecentBookingsProps {
  bookings: Booking[];
  title: string;
}

export const RecentBookings = ({
  bookings,
  title,
  columns,
}: RecentBookingsProps) => {
  return (
    <div className="bg-white rounded-lg md:p-6 p-4">
      <h2 className="md:text-lg text-[1rem] font-semibold text-gray-900 mb-4">
        {title}
      </h2>

      <DynamicTable
        data={bookings as BookingManagement[]}
        rowKey={(row) => row.id}
        columns={columns}
        color="bg-gray-50"
      />
    </div>
  );
};
