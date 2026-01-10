import { useState, useMemo } from "react";
import type { KycUser } from "@/lib/types/entities";

export interface UserFilters {
  search: string;
  role: string;
  status: string;
  timeRange: string;
}

interface UseUserFiltersOptions {
  users: KycUser[];
  initialFilters?: Partial<UserFilters>;
}

export const useUserFilters = ({
  users,
  initialFilters,
}: UseUserFiltersOptions) => {
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isAddEditModalOpen, setIsAddEditModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddUser = () => {
    setEditingUser(null);
    setIsAddEditModalOpen(true);
  };

  const handleViewUser = (user: any) => {
    setSelectedUser(user);
    setIsDetailsModalOpen(true);
  };

  const handleEditUser = (user: any) => {
    setEditingUser(user);
    setIsDetailsModalOpen(false);
    setIsAddEditModalOpen(true);
  };

  const handleSaveUser = async (userData: any) => {
    setIsLoading(true);
    try {
      console.log("Saving user:", userData);

      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast.success(
        editingUser ? "User updated successfully" : "User added successfully"
      );
      setIsAddEditModalOpen(false);
      setEditingUser(null);
    } catch (error) {
      toast.error("Failed to save user");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const [filters, setFilters] = useState<UserFilters>({
    search: initialFilters?.search || "",
    role: initialFilters?.role || "all",
    status: initialFilters?.status || "all",
    timeRange: initialFilters?.timeRange || "all",
  });

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        filters.search === "" ||
        user.firstName?.toLowerCase().includes(filters.search.toLowerCase()) ||
        user.lastName?.toLowerCase().includes(filters.search.toLowerCase()) ||
        user.email?.toLowerCase().includes(filters.search.toLowerCase()) ||
        user.city?.toLowerCase().includes(filters.search.toLowerCase()) ||
        user.role?.toLowerCase().includes(filters.search.toLowerCase());

      const matchesRole = filters.role === "all" || user.role === filters.role;
      const matchesStatus =
        filters.status === "all" || user.status === filters.status;
      const matchesTimeRange = (() => {
        if (filters.timeRange === "all" || !user.createdAt) return true;

        const userDate = new Date(user.createdAt);
        const now = new Date();
        const today = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate()
        );
        const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
        const monthAgo = new Date(
          now.getFullYear(),
          now.getMonth() - 1,
          now.getDate()
        );
        const yearAgo = new Date(
          now.getFullYear() - 1,
          now.getMonth(),
          now.getDate()
        );

        switch (filters.timeRange) {
          case "today":
            return userDate >= today;
          case "week":
            return userDate >= weekAgo;
          case "month":
            return userDate >= monthAgo;
          case "year":
            return userDate >= yearAgo;
          default:
            return true;
        }
      })();

      return matchesSearch && matchesRole && matchesStatus && matchesTimeRange;
    });
  }, [users, filters]);

  const updateFilter = (key: keyof UserFilters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      search: "",
      role: "all",
      status: "all",
      timeRange: "all",
    });
  };

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.search) count++;
    if (filters.role !== "all") count++;
    if (filters.status !== "all") count++;
    if (filters.timeRange !== "all") count++;
    return count;
  }, [filters]);

  return {
    filters,
    filteredUsers,
    updateFilter,
    resetFilters,
    activeFiltersCount,
  };
};
