import {
  Calendar,
  Users,
  MessageSquare,
  DollarSign,
  Briefcase,
  FileText,
  UserPlus,
  TrendingUp,
} from "lucide-react";

export const getDashboardStatsConfig = (stats: DashboardStats) => [
  {
    title: "Upcoming Hearings",
    value: stats.todayLawyers,
    description: "Next: Tomorrow 10:00 AM",
    icon: <Calendar className="w-5 h-5" />,
    textColor: "text-green-700",
    bgColor: "bg-green-100",
  },
  {
    title: "Active Bookings",
    value: stats.totalClients,
    description: "+12% from last month",
    icon: <Briefcase className="w-5 h-5" />,
    textColor: "text-green-700",
    bgColor: "bg-green-100",
  },
  {
    title: "Unread Messages",
    value: stats.totalCases,
    description: "02 Urgent",
    icon: <MessageSquare className="w-5 h-5" />,
    textColor: "text-red-700",
    bgColor: "bg-red-100",
  },
  {
    title: "Earnings This Month",
    value: `PKR ${stats.monthlyRevenue.toLocaleString()}`,
    description: "+8% from last month",
    icon: <DollarSign className="w-5 h-5" />,
    textColor: "text-green-700",
    bgColor: "bg-green-100",
  },
];

export const getAnalyticsStatsConfig = (stats: AnalyticsStats) => [
  {
    title: "This week No.of Cases",
    value: stats.thisWeekCases.toString(),
    bgColor: "bg-blue-100",
    textColor: "text-blue-700",
    icon: <TrendingUp className="w-5 h-5" />,
    description: "10% from last month",
  },
  {
    title: "Cases this month",
    value: stats.casesThisMonth.toString(),
    bgColor: "bg-orange-100",
    textColor: "text-orange-600",
    icon: <FileText className="w-5 h-5" />,
    description: "10% from last month",
  },
  {
    title: "New consultations",
    value: stats.newConsultations.toString(),
    bgColor: "bg-red-100",
    textColor: "text-red-700",
    icon: <UserPlus className="w-5 h-5" />,
    description: "10% from last month",
  },
  {
    title: "Total Revenue",
    value: `₨${stats.totalRevenue.toLocaleString()}`,
    bgColor: "bg-green-100",
    textColor: "text-green-700",
    icon: <DollarSign className="w-5 h-5" />,
    description: "10% from last month",
  },
];
