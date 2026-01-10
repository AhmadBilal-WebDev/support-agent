"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  Award,
  BookOpen,
  Languages,
  DollarSign,
  Calendar,
  FileText,
} from "lucide-react";

interface LawyerDetailsDialogProps {
  lawyer: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApprove?: (lawyer: any) => void;
  onReject?: (lawyer: any) => void;
}

export const LawyerDetailsDialog = ({
  lawyer,
  open,
  onOpenChange,
  onApprove,
  onReject,
}: LawyerDetailsDialogProps) => {
  if (!lawyer) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Lawyer Details</DialogTitle>
          <DialogDescription>
            Complete profile information for {lawyer.firstName}{" "}
            {lawyer.lastName}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Profile Section */}
          <div className="flex items-start gap-4">
            <Avatar className="w-24 h-24">
              <AvatarImage
                src={lawyer.profilePicture}
                alt={`${lawyer.firstName} ${lawyer.lastName}`}
              />
              <AvatarFallback className="text-2xl">
                {lawyer.firstName?.charAt(0)}
                {lawyer.lastName?.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="text-xl font-semibold">
                {lawyer.firstName} {lawyer.lastName}
              </h3>
              <p className="text-sm text-muted-foreground mb-2">
                {lawyer.lawyerType}
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge
                  variant={
                    lawyer.status === "APPROVED"
                      ? "default"
                      : lawyer.status === "PENDING"
                        ? "outline"
                        : "destructive"
                  }
                >
                  {lawyer.status}
                </Badge>
                <Badge variant="secondary">{lawyer.specialty}</Badge>
              </div>
            </div>
          </div>

          <Separator />

          {/* Contact Information */}
          <div>
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Contact Information
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="text-sm">{lawyer.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">CNIC</p>
                <p className="text-sm">{lawyer.cnic}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">City</p>
                <p className="text-sm flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {lawyer.city}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Gender</p>
                <p className="text-sm">{lawyer.gender}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Professional Information */}
          <div>
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              Professional Information
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">License Number</p>
                <p className="text-sm font-mono">
                  {lawyer.lawyerLicenseNumber}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Experience</p>
                <p className="text-sm">{lawyer.experience} years</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  Consultation Fee
                </p>
                <p className="text-sm font-semibold flex items-center gap-1">
                  <DollarSign className="w-3 h-3" />
                  Rs. {lawyer.consultationFee?.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Registered</p>
                <p className="text-sm flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(lawyer.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          <Separator />

          {/* About */}
          {lawyer.about && (
            <>
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  About
                </h4>
                <p className="text-sm text-muted-foreground">{lawyer.about}</p>
              </div>
              <Separator />
            </>
          )}

          {/* Practice Areas */}
          {lawyer.practiceAreas && lawyer.practiceAreas.length > 0 && (
            <>
              <div>
                <h4 className="font-semibold mb-3">Practice Areas</h4>
                <div className="flex flex-wrap gap-2">
                  {lawyer.practiceAreas.map((area: string, idx: number) => (
                    <Badge key={idx} variant="outline">
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>
              <Separator />
            </>
          )}

          {/* Education */}
          {lawyer.education && lawyer.education.length > 0 && (
            <>
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" />
                  Education
                </h4>
                <div className="space-y-3">
                  {lawyer.education.map((edu: any, idx: number) => (
                    <div key={idx} className="border-l-2 border-primary pl-4">
                      <p className="font-medium">{edu.degree}</p>
                      <p className="text-sm text-muted-foreground">
                        {edu.institution}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {edu.year}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <Separator />
            </>
          )}

          {/* Languages */}
          {lawyer.languages && lawyer.languages.length > 0 && (
            <>
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Languages className="w-4 h-4" />
                  Languages
                </h4>
                <div className="flex flex-wrap gap-2">
                  {lawyer.languages.map((lang: string, idx: number) => (
                    <Badge key={idx} variant="secondary">
                      {lang}
                    </Badge>
                  ))}
                </div>
              </div>
              <Separator />
            </>
          )}

          {/* Awards */}
          {lawyer.awards && lawyer.awards.length > 0 && (
            <>
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  Awards & Recognition
                </h4>
                <ul className="space-y-2">
                  {lawyer.awards.map((award: string, idx: number) => (
                    <li key={idx} className="text-sm flex items-start gap-2">
                      <span className="text-primary">•</span>
                      {award}
                    </li>
                  ))}
                </ul>
              </div>
              <Separator />
            </>
          )}

          {/* Publications */}
          {lawyer.publications && lawyer.publications.length > 0 && (
            <>
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  Publications
                </h4>
                <ul className="space-y-2">
                  {lawyer.publications.map((pub: string, idx: number) => (
                    <li key={idx} className="text-sm flex items-start gap-2">
                      <span className="text-primary">•</span>
                      {pub}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {/* Action Buttons */}
          {lawyer.status === "PENDING" && (onApprove || onReject) && (
            <>
              <Separator />
              <div className="flex gap-3 justify-end">
                {onReject && (
                  <Button
                    variant="destructive"
                    onClick={() => {
                      onReject(lawyer);
                      onOpenChange(false);
                    }}
                  >
                    Reject
                  </Button>
                )}
                {onApprove && (
                  <Button
                    onClick={() => {
                      onApprove(lawyer);
                      onOpenChange(false);
                    }}
                  >
                    Approve
                  </Button>
                )}
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
