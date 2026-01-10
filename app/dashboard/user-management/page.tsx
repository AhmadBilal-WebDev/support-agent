"use client";
import { DashboardOverview } from "@/components/Dashboard/dashbaodoverview";
import { Plus } from "lucide-react";
import React from "react";
import { useUserModal } from "@/hooks/useUserModal";
import { DynamicTable } from "@/components/Dashboard/utils/Table";
import { userColumns } from "@/components/Dashboard/utils/UserColums";
import { useUserFilters } from "@/hooks/userManagementhook";
import { UserFilterBar } from "@/components/Dashboard/userManagement/Filterbar";
import { Pagination } from "@/components/Dashboard/utils/pagination";
import { UserDetailsModal } from "@/components/Dashboard/userManagement/UserDetailsModal";
import { AddEditUserModal } from "@/components/Dashboard/userManagement/AddEditUserModal";
import { DeleteUserDialog } from "@/components/Dashboard/userManagement/DeleteUserDialogue";

const Users = [
  {
    id: "1",
    firstName: "Ahmed",
    lastName: "Khan",
    email: "ahmed.khan@example.com",
    phoneNumber: "03001234567",
    role: "USER",
    status: "ACTIVE",
    isEmailVerified: true,
    profilePicture: "/placeholder.svg?height=40&width=40",
    city: "Karachi",
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-06-10T14:20:00Z",
  },
  {
    id: "2",
    firstName: "Fatima",
    lastName: "Ali",
    email: "fatima.ali@example.com",
    phoneNumber: "03002345678",
    role: "LAWYER",
    status: "ACTIVE",
    isEmailVerified: true,
    specialty: "Family Law",
    experience: 8,
    consultationFee: 5000,
    profilePicture: "/placeholder.svg?height=40&width=40",
    city: "Lahore",
    practiceAreas: ["Family Law", "Civil Law"],
    languages: ["English", "Urdu"],
    education: [
      {
        degree: "LLB",
        institution: "University of Punjab",
        year: "2015",
      },
    ],
    lawyerAbout: "Experienced family law attorney with 8 years of practice.",
    createdAt: "2024-02-20T09:15:00Z",
    updatedAt: "2024-06-12T11:30:00Z",
  },
  {
    id: "3",
    firstName: "Imran",
    lastName: "Ahmed",
    email: "imran.ahmed@example.com",
    phoneNumber: "03003456789",
    role: "USER",
    status: "ACTIVE",
    isEmailVerified: true,
    profilePicture: "/placeholder.svg?height=40&width=40",
    city: "Islamabad",
    createdAt: "2023-11-05T08:00:00Z",
    updatedAt: "2024-06-15T16:45:00Z",
  },
  {
    id: "4",
    firstName: "Sarah",
    lastName: "Malik",
    email: "sarah.malik@example.com",
    phoneNumber: "03004567890",
    role: "LAWYER",
    status: "PENDING_VERIFICATION",
    isEmailVerified: true,
    specialty: "Corporate Law",
    experience: 5,
    consultationFee: 7000,
    profilePicture: "/placeholder.svg?height=40&width=40",
    city: "Rawalpindi",
    practiceAreas: ["Corporate Law", "Contract Law"],
    languages: ["English", "Urdu", "Punjabi"],
    education: [
      {
        degree: "LLM",
        institution: "LUMS",
        year: "2018",
      },
    ],
    createdAt: "2024-05-10T12:00:00Z",
    updatedAt: "2024-06-14T10:00:00Z",
  },
  {
    id: "5",
    firstName: "Tariq",
    lastName: "Mahmood",
    email: "tariq.mahmood@example.com",
    phoneNumber: "03005678901",
    role: "USER",
    status: "INACTIVE",
    isEmailVerified: false,
    profilePicture: "/placeholder.svg?height=40&width=40",
    city: "Faisalabad",
    createdAt: "2024-03-25T14:30:00Z",
    updatedAt: "2024-05-20T09:15:00Z",
  },
];

const UserManagement = () => {
  const {
    filters,
    filteredUsers,
    updateFilter,
    resetFilters,
    activeFiltersCount,
  } = useUserFilters({
    users: Users,
  });

  const {
    selectedUser,
    isDetailsModalOpen,
    isAddEditModalOpen,
    editingUser,
    isLoading,
    handleAddUser,
    handleViewUser,
    handleEditUser,
    handleSaveUser,
    closeDetailsModal,
    closeAddEditModal,
    handleConfirmDelete,
    isDeleteDialogOpen,
    setIsDeleteDialogOpen,
    userToDelete,
    handleDeleteUser,
  } = useUserModal();

  return (
    <div className="container  py-4 px-2 space-y-6 ">
      {/* Header  */}
      <DashboardOverview
        title="User Management"
        description="View and manage all Users efficiently"
        showButton={true}
        buttonText="Add User"
        buttonIcon={<Plus className="h-4 w-4 mr-2" />}
        handleClick={handleAddUser}
      />

      {/* Filter */}
      <UserFilterBar
        searchValue={filters.search}
        roleValue={filters.role}
        statusValue={filters.status}
        timeRangeValue={filters.timeRange}
        onSearchChange={(value) => updateFilter("search", value)}
        onRoleChange={(value) => updateFilter("role", value)}
        onStatusChange={(value) => updateFilter("status", value)}
        onTimeRangeChange={(value) => updateFilter("timeRange", value)}
        onResetFilters={resetFilters}
        activeFiltersCount={activeFiltersCount}
        totalCount={Users.length}
        filteredCount={filteredUsers.length}
      />

      {/* Table */}
      <DynamicTable
        data={filteredUsers}
        columns={userColumns(handleViewUser, handleDeleteUser)}
        rowKey={(row) => row.id}
        color="bg-white"
      />
      {/* Pagination */}
      <Pagination flterContent={filteredUsers} Lenght={Users} />

      {/* User details*/}
      <UserDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={closeDetailsModal}
        user={selectedUser}
        onEdit={handleEditUser}
      />

      {/* Add/Edit User  */}
      <AddEditUserModal
        isOpen={isAddEditModalOpen}
        onClose={closeAddEditModal}
        user={editingUser}
        onSave={handleSaveUser}
        isLoading={isLoading}
      />

      {/* Delete User  */}
      <DeleteUserDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={handleConfirmDelete}
        userName={
          userToDelete
            ? `${userToDelete.firstName} ${userToDelete.lastName}`
            : undefined
        }
      />
    </div>
  );
};

export default UserManagement;
