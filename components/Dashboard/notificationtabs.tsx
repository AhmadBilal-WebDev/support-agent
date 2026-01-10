import { Button } from "@/components/ui/button";
import { NotificationItem } from "@/hooks/notificationhook";

interface NotificationTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  notifications: NotificationItem[];
}

export const NotificationTabs = ({
  activeTab,
  onTabChange,
  notifications,
}: NotificationTabsProps) => {
  const tabs = [
    {
      id: "all",
      label: "All",
    },
    {
      id: "message",
      label: "Message",
    },
    {
      id: "reminder",
      label: "Reminder",
    },
    {
      id: "booking",
      label: "Booking",
    },
    {
      id: "payment",
      label: "Payment",
    },
  ];

  return (
    <div className="flex md:gap-2  gap-0 bg-white md:p-4 p-2 rounded-lg">
      {tabs.map((tab) => (
        <Button
          key={tab.id}
          variant="ghost"
          onClick={() => onTabChange(tab.id)}
          className={`md:text-sm  text-[0.7rem] md:px-4 md:py-2 py-0 px-[10px] rounded-md transition-colors ${
            activeTab === tab.id
              ? "bg-green-100 text-green-700 hover:bg-green-200"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          }`}
        >
          {tab.label}
        </Button>
      ))}
    </div>
  );
};
