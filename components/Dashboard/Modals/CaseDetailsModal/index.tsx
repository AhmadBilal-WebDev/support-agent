"use client";
import { X, FileDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface CaseDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  caseData: {
    id: string;
    client: string;
    caseType: string;
    court: string;
    status: string;
    lastHearing?: string;
    nextHearing?: string;
  };
}

export function CaseDetailsModal({
  isOpen,
  onClose,
  caseData,
}: CaseDetailsModalProps) {
  if (!isOpen) return null;
  const timelineItems = [
    {
      title: "Case Filed",
      date: "Mar 01, 2024",
      description: "Initial case filing completed",
      color: "bg-teal-500",
    },
    {
      title: "First Hearing",
      date: "Apr 15, 2024",
      description: "Preliminary arguments presented",
      color: "bg-blue-500",
    },
    {
      title: "Evidence Submission",
      date: "Jun 10, 2024",
      description: "All supporting documents submitted",
      color: "bg-orange-500",
    },
    {
      title: "Next Hearing Scheduled",
      date: "Jan 22, 2025",
      description: "Pending hearing scheduled",
      color: "bg-yellow-500",
    },
  ];
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "active":
        return "bg-blue-100 text-blue-800";
      case "closed":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">
            Case Details - {caseData.id}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <Tabs defaultValue="information" className="w-full">
          <TabsList className="w-full border-b rounded-none h-auto p-0">
            <TabsTrigger
              value="information"
              className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-teal-500"
            >
              Case Information
            </TabsTrigger>
            <TabsTrigger
              value="timeline"
              className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-teal-500"
            >
              Case Timeline
            </TabsTrigger>
          </TabsList>

          <TabsContent value="information" className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Client</p>
                <p className="font-medium">{caseData.client}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Case Type</p>
                <p className="font-medium">{caseData.caseType}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Court</p>
                <p className="font-medium">{caseData.court}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Case Status</p>
                <p className="font-medium">{caseData.lastHearing || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Status</p>
                <Badge className={getStatusColor(caseData.status)}>
                  {caseData.status}
                </Badge>
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-sm">Quick Actions</h3>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" className="text-teal-600">
                  <FileDown className="h-4 w-4 mr-2" />
                  Add Case
                </Button>
                <Button variant="outline" size="sm" className="text-blue-600">
                  <Download className="h-4 w-4 mr-2" />
                  Upload file
                </Button>
                <Button variant="outline" size="sm" className="text-green-600">
                  <Download className="h-4 w-4 mr-2" />
                  Download summary
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-sm">Lawyer Notes</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">
                  Client is cooperative and has provided all necessary
                  documents. Strong evidence on our side. We aim to proceed with
                  a settlement.
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="timeline" className="p-6 space-y-4">
            <div className="space-y-4">
              {timelineItems.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full ${item.color}`} />
                    {index < 3 && (
                      <div className="w-0.5 h-full bg-gray-200 mt-2" />
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-sm">{item.title}</h4>
                      <span className="text-xs text-gray-500">{item.date}</span>
                    </div>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
