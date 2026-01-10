"use client";
import { Plus } from "lucide-react";
import { useState } from "react";
import { DashboardOverview } from "@/components/Dashboard/dashbaodoverview";
import { CommonFilters } from "@/components/Dashboard/utils/CommonFiltedashbaord";
import { useCaseHistory } from "@/hooks/useCaseHistory";
import { Pagination } from "@/components/Dashboard/utils/pagination";
import { DynamicTable } from "@/components/Dashboard/utils/Table";
import { CaseTypeColumns } from "@/components/Dashboard/utils/casetype";
import { AddCaseModal } from "@/components/Dashboard/Modals/AddCaseModal";
import { CaseDetailsModal } from "@/components/Dashboard/Modals/CaseDetailsModal";
const cases = [
  {
    id: "CS-2024-001",
    client: "Sarah Ahmed",
    caseType: "Civil",
    court: "High Court Lahore",
    status: "Pending",
    lastHearing: "Dec 15, 2024",
    nextHearing: "Jan 22, 2025",
  },
  {
    id: "CS-2024-002",
    client: "Umar",
    caseType: "Civil",
    court: "High Court Lahore",
    status: "Closed",
    lastHearing: "Dec 10, 2024",
    nextHearing: "Jan 23, 2025",
  },
  {
    id: "CS-2024-003",
    client: "Sarah Ahmed",
    caseType: "Civil",
    court: "High Court Lahore",
    status: "Pending",
    lastHearing: "Dec 15, 2024",
    nextHearing: "Jan 22, 2025",
  },
  {
    id: "CS-2024-004",
    client: "Kaushan Haider",
    caseType: "Civil",
    court: "High Court Lahore",
    status: "Active",
    lastHearing: "Dec 16, 2024",
    nextHearing: "Jan 22, 2025",
  },
  {
    id: "CS-2024-005",
    client: "Umar",
    caseType: "Civil",
    court: "High Court Lahore",
    status: "Pending",
    lastHearing: "Dec 15, 2024",
    nextHearing: "Jan 23, 2025",
  },
  {
    id: "CS-2024-006",
    client: "Kaushan Haider",
    caseType: "Civil",
    court: "High Court Lahore",
    status: "Pending",
    lastHearing: "Dec 16, 2024",
    nextHearing: "Jan 22, 2025",
  },
  {
    id: "CS-2024-007",
    client: "Sahil Sheikh",
    caseType: "Civil",
    court: "High Court Lahore",
    status: "Closed",
    lastHearing: "Dec 15, 2024",
    nextHearing: "Jan 22, 2025",
  },
  {
    id: "CS-2024-008",
    client: "Mohmaz Wani",
    caseType: "Civil",
    court: "High Court Lahore",
    status: "Pending",
    lastHearing: "Dec 15, 2024",
    nextHearing: "Jan 22, 2025",
  },
  {
    id: "CS-2024-009",
    client: "Sahil Sheikh",
    caseType: "Civil",
    court: "High Court Lahore",
    status: "Active",
    lastHearing: "Dec 15, 2024",
    nextHearing: "Jan 20, 2025",
  },
  {
    id: "CS-2024-010",
    client: "John smith",
    caseType: "Civil",
    court: "High Court Lahore",
    status: "Active",
    lastHearing: "Dec 16, 2024",
    nextHearing: "Jan 27, 2025",
  },
  {
    id: "CS-2024-011",
    client: "Sarah Ahmed",
    caseType: "Civil",
    court: "High Court Lahore",
    status: "Closed",
    lastHearing: "Nov 15, 2024",
    nextHearing: "Jan 22, 2025",
  },
];


export default function CaseHistoryPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedCase, setSelectedCase] = useState<any>(null);

  const {
    filters,
    searchTerm,
    filterConfigs,
    filteredCases,
    handleFilterChange,
    handleSearchChange,
    resetFilters,
  } = useCaseHistory(cases);

  const handleAddBooking = () => {
    setIsAddModalOpen(true);
  };

  const handleViewCase = (caseData: any) => {
    setSelectedCase(caseData);
    setIsDetailsModalOpen(true);
  };

  const handleSaveCase = (caseData: any) => {
    console.log("Saving case:", caseData);
  };

  return (
    <div className="container  py-4 px-2 space-y-6 ">
      <DashboardOverview
        title="Case History"
        description="Manage and track all your legal cases"
        showButton={true}
        buttonText="Add Case"
        buttonIcon={<Plus className="h-4 w-4 mr-2" />}
        handleClick={handleAddBooking}
      />
      <CommonFilters
        filters={filters}
        searchTerm={searchTerm}
        filterConfigs={filterConfigs}
        onFilterChange={handleFilterChange}
        onSearchChange={handleSearchChange}
        onReset={resetFilters}
        showSearch={true}
        searchPlaceholder="Search by client, case ID, or court..."
        resetButtonText="Reset"
      />

      <DynamicTable
        data={filteredCases}
        columns={CaseTypeColumns(handleViewCase)}
        rowKey={(row) => row.id}
        color="bg-white"
      />

      <Pagination flterContent={filteredCases} Lenght={cases} />

      {/* Modals */}
      <AddCaseModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleSaveCase}
      />

      {selectedCase && (
        <CaseDetailsModal
          isOpen={isDetailsModalOpen}
          onClose={() => {
            setIsDetailsModalOpen(false);
            setSelectedCase(null);
          }}
          caseData={selectedCase}
        />
      )}
    </div>
  );
}
