import { Notification } from "@/hooks/dashboard1hooks";
import { NotificationItem } from "../utils/Commonnotification";

interface NotificationsRemindersProps {
  notifications: Notification[];
}

export const NotificationsReminders = ({
  notifications,
}: NotificationsRemindersProps) => {
  return (
    <div className="bg-white rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="md:text-lg text-[1rem] font-semibold text-gray-900">
          Notifications & Reminders
        </h2>
        <button className=" md:text-sm  text-[0.7rem] text-blue-600 hover:text-blue-800">
          View All
        </button>
      </div>

      <div className="space-y-3">
        {notifications.map((notification) => (
          <NotificationItem key={notification.id} notification={notification} />
        ))}
      </div>
    </div>
  );
};
