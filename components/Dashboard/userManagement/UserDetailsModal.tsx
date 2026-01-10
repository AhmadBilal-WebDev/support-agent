"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  Award,
  Languages,
  BookOpen,
  Edit,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { format } from "date-fns";

interface UserDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: any;
  onEdit: (user: any) => void;
}

export function UserDetailsModal({
  isOpen,
  onClose,
  user,
  onEdit,
}: UserDetailsModalProps) {
  if (!user) return null;

  const isLawyer = user.role === "LAWYER";

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      ACTIVE: { variant: "success" as const, label: "Active" },
      INACTIVE: { variant: "destructive" as const, label: "Inactive" },
      PENDING_VERIFICATION: { variant: "outline" as const, label: "Pending" },
      BLOCKED: { variant: "destructive" as const, label: "Blocked" },
    };

    const config = statusConfig[status as keyof typeof statusConfig] || {
      variant: "outline" as const,
      label: status,
    };

    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">User Details</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header Section */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={user.profilePicture} alt={user.firstName} />
                <AvatarFallback className="text-2xl">
                  {user.firstName?.[0]}
                  {user.lastName?.[0]}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-2xl font-bold">
                  {user.firstName} {user.lastName}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline">{user.role}</Badge>
                  {getStatusBadge(user.status)}
                  {user.isEmailVerified ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-500" />
                  )}
                </div>
              </div>
            </div>
            <Button onClick={() => onEdit(user)} variant="outline">
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="personal" className="w-full">
            <TabsList className="w-full">
              <TabsTrigger value="personal" className="flex-1">
                Personal Info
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

            {/* Personal Information */}
            <TabsContent value="personal" className="space-y-4 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 border rounded-lg">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{user.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 border rounded-lg">
                  <Phone className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">{user.phoneNumber || "N/A"}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 border rounded-lg">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">City</p>
                    <p className="font-medium">{user.city || "N/A"}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 border rounded-lg">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Joined Date</p>
                    <p className="font-medium">
                      {format(new Date(user.createdAt), "MMM dd, yyyy")}
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Professional Information  */}
            {isLawyer && (
              <TabsContent value="professional" className="space-y-4 mt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-4 border rounded-lg">
                    <Briefcase className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Specialty</p>
                      <p className="font-medium">{user.specialty || "N/A"}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 border rounded-lg">
                    <Award className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Experience
                      </p>
                      <p className="font-medium">
                        {user.experience ? `${user.experience} years` : "N/A"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 border rounded-lg col-span-2">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Consultation Fee
                      </p>
                      <p className="font-medium text-lg">
                        {user.consultationFee
                          ? `PKR ${user.consultationFee}`
                          : "N/A"}
                      </p>
                    </div>
                  </div>
                </div>

                {user.practiceAreas && user.practiceAreas.length > 0 && (
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">
                      Practice Areas
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {user.practiceAreas.map((area: string, index: number) => (
                        <Badge key={index} variant="secondary">
                          {area}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {user.lawyerAbout && (
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">About</p>
                    <p className="text-sm">{user.lawyerAbout}</p>
                  </div>
                )}
              </TabsContent>
            )}

            {/* Credentials  */}
            {isLawyer && (
              <TabsContent value="credentials" className="space-y-4 mt-4">
                {user.education && user.education.length > 0 && (
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen className="h-5 w-5 text-muted-foreground" />
                      <p className="font-semibold">Education</p>
                    </div>
                    <div className="space-y-2">
                      {user.education.map((edu: any, index: number) => (
                        <div key={index} className="p-3 bg-muted rounded-md">
                          <p className="font-medium">{edu.degree}</p>
                          <p className="text-sm text-muted-foreground">
                            {edu.institution} - {edu.year}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {user.languages && user.languages.length > 0 && (
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <Languages className="h-5 w-5 text-muted-foreground" />
                      <p className="font-semibold">Languages</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {user.languages.map((lang: string, index: number) => (
                        <Badge key={index} variant="outline">
                          {lang}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {user.awards && user.awards.length > 0 && (
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <Award className="h-5 w-5 text-muted-foreground" />
                      <p className="font-semibold">Awards</p>
                    </div>
                    <div className="space-y-2">
                      {user.awards.map((award: any, index: number) => (
                        <div key={index} className="p-3 bg-muted rounded-md">
                          <p className="font-medium">{award.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {award.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>
            )}
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
