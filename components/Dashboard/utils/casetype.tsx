import { TableColumn } from "@/components/Dashboard/utils/Table";
import { Booking } from "@/hooks/useBookingManagement";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  FileText,
  Calendar,
  Download,
} from "lucide-react";
import { format } from "date-fns";

export const CaseTypeColumns = (onViewCase?: (row: any) => void) => [
  {
    key: "id",
    label: (
      <>
        <span className="block lg:hidden">ID</span>
        <span className="hidden lg:block">Case ID</span>
      </>
    ),
    render: (value: string) => (
      <span className="font-mono lg:text-sm md:text-[12px] text-[10px] font-medium">
        {value}
      </span>
    ),
  },
  {
    key: "client",
    label: "Client",
    render: (value: string) => (
      <div className="flex items-center gap-2 md:gap-3">
        <Avatar className="h-6 w-6 md:h-8 md:w-8">
          <AvatarFallback className="lg:text-xs md:text-[10px] text-[8px]">
            {value
              ?.split(" ")
              .map((n: string) => n[0])
              .join("") || "C"}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <div className="font-medium lg:text-sm md:text-[12px] text-[10px] truncate">
            {value}
          </div>
        </div>
      </div>
    ),
  },
  {
    key: "caseType",
    label: (
      <>
        <span className="block lg:hidden">Type</span>
        <span className="hidden lg:block">Case Type</span>
      </>
    ),
    render: (value: string) => (
      <span className="lg:text-sm md:text-[12px] text-[10px] font-medium truncate">
        {value}
      </span>
    ),
  },
  {
    key: "court",
    label: "Court",
    render: (value: string) => (
      <div className="max-w-[100px] md:max-w-[150px]">
        <p
          className="lg:text-sm md:text-[12px] text-[10px] truncate"
          title={value}
        >
          {value}
        </p>
      </div>
    ),
  },
  {
    key: "status",
    label: "Status",
    render: (value: string) => {
      const statusConfig = {
        pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
        active: "bg-green-100 text-green-800 border-green-200",
        closed: "bg-blue-100 text-blue-800 border-blue-200",
        dismissed: "bg-red-100 text-red-800 border-red-200",
        settled: "bg-purple-100 text-purple-800 border-purple-200",
      };

      return (
        <div className="flex items-center gap-2">
          <span
            className={
              "inline-block w-3 h-3  ml-[30px] rounded-full sm:hidden " +
              (value.toLowerCase() === "pending"
                ? "bg-yellow-400"
                : value.toLowerCase() === "active"
                ? "bg-green-500"
                : value.toLowerCase() === "closed"
                ? "bg-blue-500"
                : value.toLowerCase() === "dismissed"
                ? "bg-red-500"
                : value.toLowerCase() === "settled"
                ? "bg-purple-500"
                : "bg-gray-400")
            }
          />
          <span className="hidden sm:inline">
            <Badge
              variant="outline"
              className={`lg:text-xs md:text-[10px] text-[8px] ${
                statusConfig[value.toLowerCase() as keyof typeof statusConfig]
              }`}
            >
              {value}
            </Badge>
          </span>
        </div>
      );
    },
  },
  {
    key: "lastHearing",
    label: (
      <>
        <span className="block lg:hidden">Last</span>
        <span className="hidden lg:block">Last Hearing</span>
      </>
    ),
    render: (value: string) => (
      <div className="lg:text-sm md:text-[12px] text-[10px]">
        {value ? (
          <div className="flex flex-col">
            <span className="truncate">
              {format(new Date(value), "MMM dd")}
            </span>
            <span className="text-gray-500 lg:text-xs md:text-[10px] text-[8px] hidden md:block">
              {format(new Date(value), "yyyy")}
            </span>
          </div>
        ) : (
          <span className="text-muted-foreground">N/A</span>
        )}
      </div>
    ),
  },
  {
    key: "nextHearing",
    label: (
      <>
        <span className="block lg:hidden">Next</span>
        <span className="hidden lg:block">Next Hearing</span>
      </>
    ),
    render: (value: string) => (
      <div className="lg:text-sm md:text-[12px] text-[10px]">
        {value ? (
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3 text-muted-foreground hidden md:block" />
            <div className="flex flex-col">
              <span className="truncate">
                {format(new Date(value), "MMM dd")}
              </span>
              <span className="text-gray-500 lg:text-xs md:text-[10px] text-[8px] hidden md:block">
                {format(new Date(value), "yyyy")}
              </span>
            </div>
          </div>
        ) : (
          <span className="text-muted-foreground">TBD</span>
        )}
      </div>
    ),
  },
  {
    key: "actions",
    label: (
      <>
        <span className="block lg:hidden">•••</span>
        <span className="hidden lg:block">Action</span>
      </>
    ),
    render: (value: any, row: any) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 md:h-8 md:w-8 p-0"
          >
            <MoreHorizontal className="h-3 w-3 md:h-4 md:w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => onViewCase?.(row)}>
            <Eye className="mr-2 h-4 w-4" />
            View Details
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Edit className="mr-2 h-4 w-4" />
            Edit Case
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
];
