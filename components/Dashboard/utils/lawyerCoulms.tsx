import { TableColumn } from "@/components/Dashboard/utils/Table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, MoreHorizontal, Check, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface UserManagement extends KycUser {
  clientImage?: string;
  lastLogin?: string;
}

export const LawyerColumns = (
  onViewUser: (row: UserManagement) => void
): TableColumn<UserManagement>[] => [
  {
    key: "firstName",
    label: "Lawyer",
    render: (_, row) => (
      <div className="flex items-center space-x-3">
        <Avatar className="w-8 h-8">
          <AvatarImage
            src={row.profilePicture || row.clientImage}
            alt={`${row.firstName} ${row.lastName}`}
          />
          <AvatarFallback>
            {row.firstName?.charAt(0)}
            {row.lastName?.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium lg:text-sm md:text-[12px] text-[10px]">
            {row.firstName} {row.lastName}
          </p>
          <p className="lg:text-xs md:text-[10px] text-[9px] text-gray-500">
            {row.email}
          </p>
        </div>
      </div>
    ),
  },
  {
    key: "specialty",
    label: (
      <>
        <span>Specialty</span>
      </>
    ),
    render: (value) => (
      <span className="lg:text-sm md:text-[12px] text-[10px]">
        {value || "N/A"}
      </span>
    ),
  },
  {
    key: "experience",
    label: "Experience",
    render: (value) => (
      <span className="lg:text-sm md:text-[12px] text-[10px]">
        {value || "N/A"}
      </span>
    ),
  },
  {
    key: "createdAt",
    label: (
      <>
        <span className="block lg:hidden">Register</span>
        <span className="hidden lg:block">Register Date</span>
      </>
    ),
    render: (value) => (
      <div className="lg:text-sm md:text-[12px] text-[10px]">
        <p>
          {" "}
          {value
            ? new Date(value).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })
            : "N/A"}
        </p>
        <p className="text-gray-500 lg:text-xs md:text-[10px] text-[9px]">
          {value ? new Date(value).toLocaleTimeString() : ""}
        </p>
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
            (value === "Approved"
              ? "bg-green-500"
              : value === "PENDING"
                ? "bg-yellow-400"
                : value === "Reject"
                  ? "bg-red-500"
                  : "bg-gray-400")
          }
        />
        <span className="hidden sm:inline">
          <Badge
            className={
              value === "APPROVED"
                ? "bg-green-100 text-green-800 border-green-200"
                : value === "PENDING"
                  ? "bg-yellow-100 text-yellow-800 border-yellow-200"
                  : value === "REJECT"
                    ? "bg-red-100 text-red-800 border-red-200"
                    : "bg-gray-100 text-gray-800 border-gray-200"
            }
          >
            <span className="lg:text-sm md:text-[12px] text-[10px]">
              {value?.replace(/_/g, " ")}
            </span>
          </Badge>
        </span>
      </div>
    ),
  },
  {
    key: "actions",
    label: "Actions",
    render: (_, row) => (
      <>
        <div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => onViewUser(row)}>
                <Eye className="w-4 h-4 mr-2" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => onApproveUser(row)}
                className="text-green-600 focus:text-green-600"
              >
                <Check className="w-4 h-4 mr-2" />
                Approve
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onRejectUser(row)}
                className="text-destructive focus:text-destructive"
              >
                <X className="w-4 h-4 mr-2" />
                Reject
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </>
    ),
  },
];
