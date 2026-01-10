import { Pagination } from "@/components/Dashboard/utils/pagination";
import { NotificationItem } from "@/hooks/notificationhook";
import { NotificationIcon } from "./utils/NotificationIcons";


interface NotificationsListProps {
  notifications: NotificationItem[];
  activeTab: string;
}
export const NotificationsList = ({
  notifications,
  activeTab,
}: NotificationsListProps) => {

  const getNotificationColor = (type: string) => {
    const colors = {
      booking: "bg-blue-100 text-blue-600",
      payment: "bg-green-100 text-green-600",
      reminder: "bg-yellow-100 text-yellow-600",
      message: "bg-gray-100 text-gray-600",
      court: "bg-yellow-100 text-yellow-600",
    };
    return colors[type as keyof typeof colors] || "bg-gray-100 text-gray-600";
  };

  if (notifications.length === 0) {
    return (
      <div className="bg-white rounded-lg p-8 text-center">
        <div className="text-gray-400 text-4xl mb-4">🔔</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No notifications found
        </h3>
        <p className="text-gray-500">
          {activeTab === "all"
            ? "You're all caught up! No notifications at the moment."
            : `No ${activeTab} notifications found.`}
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="divide-y divide-gray-200 ">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className="flex items-start space-x-4  md:p-4 px-0 py-4 hover:bg-gray-50 transition-colors"
          >
            {/* Notification Icon */}
            <div
              className={`flex-shrink-0 w-10 h-10 rounded-full ${getNotificationColor(
                notification.type
              )} flex items-center justify-center`}
            >
              <NotificationIcon type={notification.type} />
            </div>

            {/* Notification Content */}
            <div className="flex-1 min-w-0">
              <h4 className="md:text-sm text-[12px] font-medium text-gray-900 mb-1">
                {notification.title}
              </h4>
              <p className="md:text-sm text-[10px] text-gray-600 mb-1">
                {notification.description}
              </p>
              {notification.caseNumber && (
                <span className="md:text-xs text-[8px]  text-gray-500">
                  {notification.caseNumber}
                </span>
              )}
            </div>

            {/* Time and Status */}
            <div className="flex-shrink-0 flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-gray-500">
                  {notification.time}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <Pagination
        flterContent={notifications as string}
        Lenght={notifications as string}
      />
    </div>
  );
};
