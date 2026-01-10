import {
  Calendar,
  CreditCard,
  Clock,
  MessageSquare,
  LucideIcon,
} from "lucide-react";

export const NotificationIcon = ({ type }: { type: string }) => {
  const getIcon = (type: string): LucideIcon => {
    const icons = {
      booking: Calendar,
      payment: CreditCard,
      reminder: Clock,
      message: MessageSquare,
    };
    return icons[type as keyof typeof icons] || MessageSquare;
  };

  const Icon = getIcon(type);
  return <Icon className="w-5 h-5" />;
};
