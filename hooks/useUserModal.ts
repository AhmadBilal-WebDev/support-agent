import { useState } from "react";
import { toast } from "sonner";

export function useUserModal() {
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isAddEditModalOpen, setIsAddEditModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<any>(null);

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

  const closeDetailsModal = () => {
    setIsDetailsModalOpen(false);
    setSelectedUser(null);
  };

  const closeAddEditModal = () => {
    setIsAddEditModalOpen(false);
    setEditingUser(null);
  };

  const handleSaveUser = async (userData: any) => {
    setIsLoading(true);
    try {
      console.log("Saving user:", userData);
      toast.success(
        editingUser ? "User updated successfully" : "User added successfully"
      );
      closeAddEditModal();
    } catch (error) {
      toast.error("Failed to save user");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };


   const handleDeleteUser = (user: any) => {
    setUserToDelete(user);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    console.log("Delete User:", userToDelete);
    setIsDeleteDialogOpen(false);
    setUserToDelete(null);
  };

  return {
    selectedUser,
    isDetailsModalOpen,
    isAddEditModalOpen,
    editingUser,
    isLoading,
    handleAddUser,
    handleViewUser,
    handleEditUser,
    handleSaveUser,
    handleDeleteUser,
    closeDetailsModal,
    closeAddEditModal,
    handleConfirmDelete,
    isDeleteDialogOpen,
    setIsDeleteDialogOpen,
    userToDelete,
  };
}
