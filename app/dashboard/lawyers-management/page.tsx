"use client";
import { DashboardOverview } from "@/components/Dashboard/dashbaodoverview";
import React, { useState } from "react";
import { DynamicTable } from "@/components/Dashboard/utils/Table";
import { useLawyerFilters } from "@/hooks/use-lawyerhooks";
import { LawyerManagementFilters } from "@/components/Dashboard/LawyerManagement/LawyersFilter";
import { LawyerColumns } from "@/components/Dashboard/utils/lawyerCoulms";
import { Pagination } from "@/components/Dashboard/utils/pagination";
import { LawyerDetailsDialog } from "@/components/Dashboard/LawyerManagement/LawyerDetailsDialog";

const Lawyers = [
  {
    id: "1",
    firstName: "Ahmed",
    lastName: "Khan",
    email: "ahmed.khan@lawfirm.pk",
    about:
      "Experienced criminal defense attorney with over 15 years of practice in Pakistan's legal system. Specialized in high-profile cases and corporate law.",
    experience: 15,
    cnic: "42101-1234567-1",
    lawyerLicenseNumber: "LHC-2008-12345",
    gender: "Male",
    lawyerType: "Senior Advocate",
    specialty: "Criminal Law",
    practiceAreas: ["Criminal Defense", "Corporate Law", "Constitutional Law"],
    city: "Lahore",
    consultationFee: 5000,
    education: [
      {
        degree: "LLB",
        institution: "Punjab University Law College",
        year: "2006",
      },
      {
        degree: "LLM",
        institution: "University of London",
        year: "2010",
      },
    ],
    languages: ["Urdu", "English", "Punjabi"],
    awards: [
      "Best Criminal Lawyer Award 2020",
      "Punjab Bar Council Excellence Award",
    ],
    publications: [
      "Criminal Justice Reform in Pakistan",
      "Constitutional Rights and Freedoms",
    ],
    status: "REJECT",
    profilePicture: "https://i.pravatar.cc/150?img=12",
    createdAt: "2023-01-15T10:30:00Z",
  },
  {
    id: "2",
    firstName: "Fatima",
    lastName: "Ali",
    email: "fatima.ali@legalservices.pk",
    about:
      "Dedicated family law specialist focusing on women's rights and child custody cases. Passionate about providing accessible legal aid.",
    experience: 8,
    cnic: "42201-9876543-2",
    lawyerLicenseNumber: "KHI-2015-67890",
    gender: "Female",
    lawyerType: "Advocate",
    specialty: "Family Law",
    practiceAreas: ["Family Law", "Women's Rights", "Child Custody"],
    city: "Karachi",
    consultationFee: 3000,
    education: [
      {
        degree: "LLB",
        institution: "Karachi University",
        year: "2014",
      },
    ],
    languages: ["Urdu", "English", "Sindhi"],
    awards: ["Women Empowerment Legal Award 2022"],
    publications: ["Family Law in Modern Pakistan"],
    status: "PENDING",
    profilePicture: "https://i.pravatar.cc/150?img=5",
    createdAt: "2023-03-20T14:45:00Z",
  },
  {
    id: "3",
    firstName: "Imran",
    lastName: "Shah",
    email: "imran.shah@taxlaw.pk",
    about:
      "Corporate and tax law expert helping businesses navigate complex regulatory frameworks. Former consultant at Big 4 firm.",
    experience: 12,
    cnic: "37405-5555555-3",
    lawyerLicenseNumber: "ISB-2011-23456",
    gender: "Male",
    lawyerType: "Senior Advocate",
    specialty: "Corporate & Tax Law",
    practiceAreas: ["Corporate Law", "Tax Law", "Mergers & Acquisitions"],
    city: "Islamabad",
    consultationFee: 7500,
    education: [
      {
        degree: "LLB",
        institution: "Quaid-i-Azam University",
        year: "2009",
      },
      {
        degree: "MBA",
        institution: "LUMS",
        year: "2012",
      },
    ],
    languages: ["Urdu", "English"],
    awards: ["Best Corporate Lawyer 2021", "Tax Excellence Award"],
    publications: ["Corporate Taxation in Pakistan", "M&A Legal Framework"],
    status: "APPROVED",
    profilePicture: "https://i.pravatar.cc/150?img=33",
    createdAt: "2025-02-10T09:15:00Z",
  },
  {
    id: "4",
    firstName: "Sana",
    lastName: "Malik",
    email: "sana.malik@civilrights.pk",
    about:
      "Civil rights advocate fighting for social justice and human rights in Pakistan. Works with NGOs and marginalized communities.",
    experience: 6,
    cnic: "54000-7777777-4",
    lawyerLicenseNumber: "LHR-2017-88888",
    gender: "Female",
    lawyerType: "Advocate",
    specialty: "Civil Rights",
    practiceAreas: [
      "Human Rights",
      "Civil Rights",
      "Public Interest Litigation",
    ],
    city: "Lahore",
    consultationFee: 2000,
    education: [
      {
        degree: "LLB",
        institution: "Lahore University of Management Sciences",
        year: "2016",
      },
    ],
    languages: ["Urdu", "English", "Punjabi"],
    awards: ["Human Rights Defender Award 2023"],
    publications: ["Human Rights in Pakistan: Challenges and Solutions"],
    status: "PENDING",
    profilePicture: "https://i.pravatar.cc/150?img=9",
    createdAt: "2024-12-15T11:20:00Z",
  },
];

const LawyerRegistration = () => {
  const [selectedLawyer, setSelectedLawyer] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const {
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    dateRangeFilter,
    setDateRangeFilter,
    filteredLawyers,
  } = useLawyerFilters(Lawyers);

  const handleViewLawyer = (row: any) => {
    setSelectedLawyer(row);
    setIsDialogOpen(true);
  };

  const handleApproveLawyer = (row: any) => {
    console.log("Approve Lawyer:", row);
  };

  const handleRejectLawyer = (row: any) => {
    console.log("Reject Lawyer:", row);
  };

  return (
    <div className="container  py-4 px-2 space-y-6 ">
      {/* Header  */}
      <DashboardOverview
        title="Lawyer Management"
        description="View and manage all Lawyers efficiently"
        showButton={false}
      />

      {/* Filters */}
      <LawyerManagementFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        dateRangeFilter={dateRangeFilter}
        onDateRangeFilterChange={setDateRangeFilter}
      />

      {/* Table */}
      <DynamicTable
        data={filteredLawyers}
        columns={LawyerColumns(handleViewLawyer)}
        rowKey={(row) => row.id}
        color="bg-white"
      />

      <Pagination flterContent={filteredLawyers} Lenght={Lawyers} />

      <LawyerDetailsDialog
        lawyer={selectedLawyer}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onApprove={handleApproveLawyer}
        onReject={handleRejectLawyer}
      />
    </div>
  );
};

export default LawyerRegistration;
