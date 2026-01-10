import { useState, useCallback } from "react";

interface FilterConfig {
  id: string;
  label: string;
  options: Array<{ value: string; label: string }>;
}

interface UseCommonFiltersProps {
  initialFilters: Record<string, string>;
  filterConfigs: FilterConfig[];
}

export const useCommonFilters = ({
  initialFilters,
  filterConfigs,
}: UseCommonFiltersProps) => {
  const [filters, setFilters] = useState(initialFilters);
  const [searchTerm, setSearchTerm] = useState("");

  const handleFilterChange = useCallback((filterId: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [filterId]: value,
    }));
  }, []);

  const handleSearchChange = useCallback((value: string) => {
    setSearchTerm(value);
  }, []);

  const getActiveFiltersCount = useCallback(() => {
    return Object.entries(filters).filter(
      ([key, value]) => value !== "all" && value !== initialFilters[key]
    ).length;
  }, [filters, initialFilters]);

  const hasActiveFilters = useCallback(() => {
    return getActiveFiltersCount() > 0 || searchTerm.length > 0;
  }, [getActiveFiltersCount, searchTerm]);

  const resetFilters = useCallback(() => {
    setFilters(initialFilters);
    setSearchTerm("");
  }, [initialFilters]);

  return {
    filters,
    searchTerm,
    filterConfigs,
    handleFilterChange,
    handleSearchChange,
    getActiveFiltersCount,
    hasActiveFilters,
    resetFilters,
  };
};
