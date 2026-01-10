import { Notification } from "@/hooks/dashboard1hooks";
import { NotificationIcon } from "./NotificationIcons";

interface NotificationItemProps {
  notification: Notification;
}

export const NotificationItem = ({ notification }: NotificationItemProps) => {
  const colorClasses = {
    blue: "bg-blue-100 border-blue-200",
    green: "bg-green-100 border-green-200",
    gray: "bg-gray-100 border-gray-200",
    yellow: "bg-yellow-100 border-yellow-200",
  };

  const getNotificationColor = (type: string) => {
    const colors = {
      booking: "text-blue-600",
      payment: " text-green-600",
      reminder: " text-yellow-600",
      message: " text-gray-600",
    };
    return colors[type as keyof typeof colors] || "bg-gray-100 text-gray-600";
  };
  

  return (
    <div
      className={`flex items-center space-x-3 p-3 rounded-lg border ${
        colorClasses[notification.color as keyof typeof colorClasses]
      }`}
    >
      <div className="flex-shrink-0">
        <div
          className={`w-8 h-8 rounded-full bg-white flex items-center justify-center ${getNotificationColor(
            notification.type
          )}`}
        >
          <NotificationIcon type={notification.type} />
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900">
          {notification.title}
        </p>
        <p className="text-xs text-gray-500">{notification.time}</p>
      </div>
    </div>
  );
};
