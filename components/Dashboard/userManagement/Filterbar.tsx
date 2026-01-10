"use client";

import React from "react";
import { Search, Filter, RefreshCw, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  USER_ROLE_OPTIONS,
  USER_STATUS_OPTIONS,
  TIME_FILTER_OPTIONS,
} from "@/lib/constants/dashboardFilters";

interface UserFilterBarProps {
  searchValue: string;
  roleValue: string;
  statusValue: string;
  timeRangeValue: string;
  onSearchChange: (value: string) => void;
  onRoleChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onTimeRangeChange: (value: string) => void;
  onResetFilters: () => void;
  activeFiltersCount: number;
  totalCount: number;
  filteredCount: number;
}

export const UserFilterBar: React.FC<UserFilterBarProps> = ({
  searchValue,
  roleValue,
  statusValue,
  timeRangeValue,
  onSearchChange,
  onRoleChange,
  onStatusChange,
  onTimeRangeChange,
  onResetFilters,
  activeFiltersCount,
  totalCount,
  filteredCount,
}) => {
  return (
    <div className=" space-y-4">
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by name, email, city, or role..."
            className="pl-10"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>
      <div className="flex flex-row gap-3">
        <Select value={roleValue} onValueChange={onRoleChange}>
          <SelectTrigger className="w-auto text-[0.7rem] md:text-[0.875rem]">
            <SelectValue placeholder="Filter by role" />
          </SelectTrigger>
          <SelectContent>
            {USER_ROLE_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={statusValue} onValueChange={onStatusChange}>
          <SelectTrigger className="w-auto text-[0.7rem] md:text-[0.875rem] ">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            {USER_STATUS_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={timeRangeValue} onValueChange={onTimeRangeChange}>
          <SelectTrigger className="w-auto text-[0.7rem] md:text-[0.875rem]">
            <SelectValue placeholder="Time range" />
          </SelectTrigger>
          <SelectContent>
            {TIME_FILTER_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
