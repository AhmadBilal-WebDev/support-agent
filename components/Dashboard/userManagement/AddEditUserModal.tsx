"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2 } from "lucide-react";
import { useUserForm } from "@/hooks/useUserForm";
import { FormField } from "./utils/FormField";
import { ArrayFieldManager } from "./utils/ArrayFieldManager";
import { EducationField, AwardField } from "./utils/ComplexFieldManager";

interface AddEditUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  user?: any;
  onSave: (userData: any) => void;
  isLoading?: boolean;
}

export function AddEditUserModal({
  isOpen,
  onClose,
  user,
  onSave,
  isLoading = false,
}: AddEditUserModalProps) {
  const {
    formData,
    isEditMode,
    handleChange,
    newPracticeArea,
    setNewPracticeArea,
    addPracticeArea,
    removePracticeArea,
    newLanguage,
    setNewLanguage,
    addLanguage,
    removeLanguage,
    addEducation,
    updateEducation,
    removeEducation,
    addAward,
    updateAward,
    removeAward,
    validateForm,
    prepareFormData,
  } = useUserForm(user, isOpen);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    const userData = prepareFormData();
    onSave(userData);
  };

  const isLawyer = formData.role === "LAWYER";

  const roleOptions = [
    { value: "USER", label: "User" },
    { value: "LAWYER", label: "Lawyer" },
  ];

  const statusOptions = [
    { value: "ACTIVE", label: "Active" },
    { value: "INACTIVE", label: "Inactive" },
    { value: "PENDING_VERIFICATION", label: "Pending Verification" },
    { value: "BLOCKED", label: "Blocked" },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {isEditMode ? "Edit User" : "Add New User"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Tabs defaultValue="basic" className="w-full">
            <TabsList className="w-full">
              <TabsTrigger value="basic" className="flex-1">
                Basic Info
              </TabsTrigger>
              {isLawyer && (
                <>
                  <TabsTrigger value="professional" className="flex-1">
                    Professional
                  </TabsTrigger>
                  <TabsTrigger value="credentials" className="flex-1">
                    Credentials
                  </TabsTrigger>
                </>
              )}
            </TabsList>

            {/* Basic Information */}
            <TabsContent value="basic" className="space-y-4 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  label="First Name"
                  id="firstName"
                  value={formData.firstName}
                  onChange={(value) => handleChange("firstName", value)}
                  placeholder="Enter first name"
                  required
                />

                <FormField
                  label="Last Name"
                  id="lastName"
                  value={formData.lastName}
                  onChange={(value) => handleChange("lastName", value)}
                  placeholder="Enter last name"
                  required
                />

                <FormField
                  label="Email"
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(value) => handleChange("email", value)}
                  placeholder="Enter email"
                  required
                  disabled={isEditMode}
                />

                <FormField
                  label="Phone Number"
                  id="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={(value) => handleChange("phoneNumber", value)}
                  placeholder="Enter phone number"
                />

                <FormField
                  label="Password"
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(value) => handleChange("password", value)}
                  placeholder={
                    isEditMode
                      ? "Leave blank to keep current password"
                      : "Enter password"
                  }
                  required={!isEditMode}
                />

                <FormField
                  label="City"
                  id="city"
                  value={formData.city}
                  onChange={(value) => handleChange("city", value)}
                  placeholder="Enter city"
                />

                <FormField
                  label="Role"
                  id="role"
                  type="select"
                  value={formData.role}
                  onChange={(value) => handleChange("role", value)}
                  options={roleOptions}
                />

                <FormField
                  label="Status"
                  id="status"
                  type="select"
                  value={formData.status}
                  onChange={(value) => handleChange("status", value)}
                  options={statusOptions}
                />
              </div>
            </TabsContent>

            {/* Professional Information */}
            {isLawyer && (
              <TabsContent value="professional" className="space-y-4 mt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    label="Specialty"
                    id="specialty"
                    value={formData.specialty}
                    onChange={(value) => handleChange("specialty", value)}
                    placeholder="e.g., Corporate Law"
                  />

                  <FormField
                    label="Experience (years)"
                    id="experience"
                    type="number"
                    value={formData.experience}
                    onChange={(value) => handleChange("experience", value)}
                    placeholder="Enter years of experience"
                  />

                  <FormField
                    label="Consultation Fee (PKR)"
                    id="consultationFee"
                    type="number"
                    value={formData.consultationFee}
                    onChange={(value) => handleChange("consultationFee", value)}
                    placeholder="Enter consultation fee"
                    className="md:col-span-2"
                  />
                </div>

                <FormField
                  label="About"
                  id="lawyerAbout"
                  type="textarea"
                  value={formData.lawyerAbout}
                  onChange={(value) => handleChange("lawyerAbout", value)}
                  placeholder="Brief description about the lawyer"
                  rows={4}
                />

                <ArrayFieldManager
                  label="Practice Areas"
                  items={formData.practiceAreas}
                  onAdd={addPracticeArea}
                  onRemove={removePracticeArea}
                  placeholder="Add practice area"
                  inputValue={newPracticeArea}
                  onInputChange={setNewPracticeArea}
                />
              </TabsContent>
            )}

            {/* Credentials */}
            {isLawyer && (
              <TabsContent value="credentials" className="space-y-4 mt-4">
                <ArrayFieldManager
                  label="Languages"
                  items={formData.languages}
                  onAdd={addLanguage}
                  onRemove={removeLanguage}
                  placeholder="Add language"
                  inputValue={newLanguage}
                  onInputChange={setNewLanguage}
                />

                <EducationField
                  education={formData.education}
                  onAdd={addEducation}
                  onUpdate={updateEducation}
                  onRemove={removeEducation}
                />

                <AwardField
                  awards={formData.awards}
                  onAdd={addAward}
                  onUpdate={updateAward}
                  onRemove={removeAward}
                />
              </TabsContent>
            )}
          </Tabs>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isEditMode ? "Update User" : "Add User"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
