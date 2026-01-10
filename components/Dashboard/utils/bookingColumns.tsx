import { TableColumn } from "@/components/Dashboard/utils/Table";
import { Booking } from "@/hooks/useBookingManagement";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const bookingColumns = (
  onViewBooking: (row: BookingManagement) => void
): TableColumn<BookingManagement>[] => [
  {
    key: "clientName",
    label: "Client",
    render: (_, row) => (
      <div className="flex items-center space-x-3">
        <Avatar className="w-8 h-8">
          <AvatarImage src={row.clientImage} alt={row.clientName} />
          <AvatarFallback>{row.clientName.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium lg:text-sm md:text-[12px] text-[10px]">
            {row.clientName}
          </p>
          <p className="lg:text-xs md:text-[10px] text-[9px] text-gray-500">
            {row.clientEmail}
          </p>
        </div>
      </div>
    ),
  },
  {
    key: "caseType",
    label: (
      <>
        <span className="block lg:hidden">Case</span>
        <span className="hidden lg:block">Case Type</span>
      </>
    ),
    render: (value) => (
      <span className="lg:text-sm md:text-[12px] text-[10px] font-medium ">
        {value}
      </span>
    ),
  },
  {
    key: "date",
    label: (
      <>
        <span className="block lg:hidden">Date</span>
        <span className="hidden lg:block">Date & Time</span>
      </>
    ),
    render: (_, row) => (
      <div className="lg:text-sm md:text-[12px] text-[10px]">
        <p>{row.date}</p>
        <p className="text-gray-500">{row.time}</p>
      </div>
    ),
  },
  {
    key: "status",
    label: "Status",
    render: (value) => (
      <div className="flex items-center gap-2">
        <span
          className={
            "inline-block w-3 h-3 rounded-full sm:hidden ml-[20px] " +
            (value === "pending"
              ? "bg-yellow-400"
              : value === "confirmed"
              ? "bg-green-500"
              : value === "completed"
              ? "bg-blue-500"
              : value === "cancelled"
              ? "bg-red-500"
              : "bg-gray-400")
          }
        />
        <span className="hidden sm:inline">
          <Badge
            className={
              value === "pending"
                ? "bg-yellow-100 text-yellow-800 border-yellow-200"
                : value === "confirmed"
                ? "bg-green-100 text-green-800"
                : value === "completed"
                ? "bg-blue-100 text-blue-800"
                : value === "cancelled"
                ? "bg-red-100 text-red-800"
                : "bg-gray-100 text-gray-800"
            }
          >
            {value.charAt(0).toUpperCase() + value.slice(1)}
          </Badge>
        </span>
      </div>
    ),
  },
  {
    key: "fee",
    label: "Fee",
    render: (value) => (
      <span className="lg:text-sm md:text-[12px] text-[10px] font-medium">
        {value}
      </span>
    ),
  },
  {
    key: "actions",
    label: "Actions",
    render: (_, row) => (
      <Button
        variant="outline"
        size="sm"
        className="text-blue-600 hover:text-blue-800"
        onClick={() => onViewBooking(row)}
      >
        View
      </Button>
    ),
  },
];
