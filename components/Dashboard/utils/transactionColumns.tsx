import { TableColumn } from "@/components/Dashboard/utils/Table";
import { Transaction } from "@/hooks/useAnalytics";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export const transactionColumns: TableColumn<Transaction>[] = [
  {
    key: "id",
    label: (
      <>
        <span className="block lg:hidden">ID</span>
        <span className="hidden lg:block">Transaction ID</span>
      </>
    ),
    render: (value) => (
      <span className="lg:text-sm md:text-[12px] text-[10px] font-medium ">
        {value}
      </span>
    ),
  },
  {
    key: "clientName",
    label: (
      <>
        <span className="block lg:hidden">Client</span>
        <span className="hidden lg:block">Client Name</span>
      </>
    ),
    render: (_, row) => (
      <div className="flex items-center space-x-3">
        <Avatar className="w-8 h-8">
          <AvatarImage src={row.clientImage} alt={row.clientName} />
          <AvatarFallback>{row.clientName.charAt(0)}</AvatarFallback>
        </Avatar>
        <span className="font-medium lg:text-sm md:text-[12px] text-[10px]">
          {row.clientName}
        </span>
      </div>
    ),
  },
  {
    key: "caseType",
    label: (
      <>
        <span className="block lg:hidden">Case</span>
        <span className="hidden lg:block">Case Type</span>
      </>
    ),
    render: (value) => (
      <span className="lg:text-sm md:text-[12px] text-[10px] font-medium ">
        {value}
      </span>
    ),
  },
  {
    key: "courtName",
    label: (
      <>
        <span className="block lg:hidden">C.Name</span>
        <span className="hidden lg:block">Court Name</span>
      </>
    ),
    render: (value) => (
      <span className="lg:text-sm md:text-[12px] text-[10px] font-medium ">
        {value}
      </span>
    ),
  },
  {
    key: "date",
    label: "Date",
    render: (value) => (
      <span className="lg:text-sm md:text-[12px] text-[10px] font-medium ">
        {value}
      </span>
    ),
  },
  {
    key: "amount",
    label: "Amount",
    render: (value) => (
      <span className="lg:text-sm md:text-[12px] text-[10px] font-medium ">
        {value}
      </span>
    ),
  },
  {
    key: "status",
    label: "Status",
    render: (value) => (
      <div className="flex items-center gap-2">
        <span
          className={
            "inline-block w-3 h-3 rounded-full sm:hidden ml-[20px] " +
            (value === "Paid"
              ? "bg-green-100 text-green-500"
              : value === "Cancel"
              ? "bg-red-100 text-red-500"
              : value === "Pending"
              ? "bg-yellow-100 text-yellow-500"
              : "bg-gray-100 text-gray-500")
          }
        />
        <span className="hidden sm:inline">
          <Badge
            className={
              value === "Paid"
                ? "bg-green-100 text-green-800 border-green-200"
                : value === "Cancel"
                ? "bg-red-100 text-red-800 border-red-200"
                : value === "Pending"
                ? "bg-yellow-100 text-yellow-800 border-yellow-200"
                : "bg-gray-100 text-gray-800 border-gray-200"
            }
          >
            {value.charAt(0).toUpperCase() + value.slice(1)}
          </Badge>
        </span>
      </div>
    ),
  },
];
