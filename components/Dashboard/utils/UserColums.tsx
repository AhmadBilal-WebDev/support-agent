import { TableColumn } from "@/components/Dashboard/utils/Table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { KycUser } from "@/lib/types/entities";
import { Eye, Trash2, MoreHorizontal } from "lucide-react";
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

export const userColumns = (
  onViewUser: (row: UserManagement) => void,
  onDeleteUser: (row: UserManagement) => void
): TableColumn<UserManagement>[] => [
  {
    key: "firstName",
    label: "User",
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
    key: "role",
    label: (
      <>
        <span className="block lg:hidden">Role</span>
        <span className="hidden lg:block">User Role</span>
      </>
    ),
    render: (value) => (
      <Badge
        variant="outline"
        className={
          value === "ADMIN"
            ? "bg-purple-100 text-purple-800 border-purple-200"
            : value === "LAWYER"
            ? "bg-blue-100 text-blue-800 border-blue-200"
            : value === "LAWFIRM"
            ? "bg-indigo-100 text-indigo-800 border-indigo-200"
            : "bg-gray-100 text-gray-800 border-gray-200"
        }
      >
        <span className="lg:text-sm md:text-[12px] text-[10px]">
          {value?.replace("_", " ")}
        </span>
      </Badge>
    ),
  },
  {
    key: "phoneNumber",
    label: (
      <>
        <span className="block lg:hidden">Phone</span>
        <span className="hidden lg:block">Phone Number</span>
      </>
    ),
    render: (value) => (
      <span className="lg:text-sm md:text-[12px] text-[10px]">
        {value || "N/A"}
      </span>
    ),
  },
  {
    key: "city",
    label: "City",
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
        <span className="block lg:hidden">Joined</span>
        <span className="hidden lg:block">Joined Date</span>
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
            (value === "ACTIVE"
              ? "bg-green-500"
              : value === "INACTIVE"
              ? "bg-gray-400"
              : value === "PENDING_VERIFICATION"
              ? "bg-yellow-400"
              : value === "BLOCKED"
              ? "bg-red-500"
              : "bg-gray-400")
          }
        />
        <span className="hidden sm:inline">
          <Badge
            className={
              value === "ACTIVE"
                ? "bg-green-100 text-green-800 border-green-200"
                : value === "INACTIVE"
                ? "bg-gray-100 text-gray-800 border-gray-200"
                : value === "PENDING_VERIFICATION"
                ? "bg-yellow-100 text-yellow-800 border-yellow-200"
                : value === "BLOCKED"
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
    key: "isEmailVerified",
    label: (
      <>
        <span className="block lg:hidden">Verified</span>
        <span className="hidden lg:block">Email Verified</span>
      </>
    ),
    render: (value) => (
      <Badge
        variant={value ? "default" : "secondary"}
        className="lg:text-sm md:text-[12px] text-[10px]"
      >
        {value ? "Yes" : "No"}
      </Badge>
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
                onClick={() => onDeleteUser(row)}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete User
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </>
    ),
  },
];
