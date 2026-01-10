"use client";

import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Download } from "lucide-react";

interface FilterConfig {
  id: string;
  label: string;
  options: Array<{ value: string; label: string }>;
}

interface CommonFiltersProps {
  filters: Record<string, string>;
  searchTerm: string;
  filterConfigs: FilterConfig[];
  onFilterChange: (filterId: string, value: string) => void;
  onSearchChange: (value: string) => void;
  onReset: () => void;
  showSearch?: boolean;
  searchPlaceholder?: string;
  className?: string;
  resetButtonText?: string;
  resetButtonVariant?:
    | "default"
    | "outline"
    | "secondary"
    | "destructive"
    | "ghost"
    | "link";
}

export const CommonFilters = ({
  filters,
  searchTerm,
  filterConfigs,
  onFilterChange,
  onSearchChange,
  onReset,
  showSearch = true,
  searchPlaceholder = "Search...",
  className = "",
  resetButtonText = "Reset",
  resetButtonVariant = "outline",
}: CommonFiltersProps) => {
  return (
    <Card className={`bg-transparent border-none shadow-none ${className}`}>
      <CardContent className="p-0">
        <div className="flex flex-col gap-4">
          <div className="flex  justify-between gap-4">
            <div className="flex  gap-4">
              {filterConfigs.map((filterConfig) => (
                <Select
                  key={filterConfig.id}
                  value={filters[filterConfig.id] || "all"}
                  onValueChange={(value) =>
                    onFilterChange(filterConfig.id, value)
                  }
                >
                  <SelectTrigger className="w-auto text-[0.7rem] md:text-[0.875rem]">
                    <SelectValue
                      placeholder={filterConfig.label}
                    
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {filterConfig.options.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ))}
            </div>

            {/* Export Button */}
            <div className="lg:flex justify-end  hidden ">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
