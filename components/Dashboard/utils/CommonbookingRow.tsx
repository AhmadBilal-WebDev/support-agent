
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Booking } from "@/hooks/dashboard1hooks";

interface BookingRowProps {
  booking: Booking;
}

export const BookingRow = ({ booking }: BookingRowProps) => {
  const statusColors = {
    pending: "bg-orange-100 text-orange-800",
    confirmed: "bg-green-100 text-green-800",
    completed: "bg-gray-100 text-gray-800",
  };

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50">
      <td className="py-4 px-4">
        <div className="flex items-center space-x-3">
          <Avatar className="w-8 h-8">
            <AvatarImage src={booking.clientImage} alt={booking.clientName} />
            <AvatarFallback>{booking.clientName.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="text-sm font-medium text-gray-900">
            {booking.clientName}
          </span>
        </div>
      </td>
      <td className="py-4 px-4 text-sm text-gray-600">{booking.caseType}</td>
      <td className="py-4 px-4 text-sm text-gray-600">{booking.date}</td>
      <td className="py-4 px-4">
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            statusColors[booking.status]
          }`}
        >
          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
        </span>
      </td>
      <td className="py-4 px-4">
        <Button
          variant="ghost"
          size="sm"
          className="text-blue-600 hover:text-blue-800"
        >
          View All
        </Button>
      </td>
    </tr>
  );
};
