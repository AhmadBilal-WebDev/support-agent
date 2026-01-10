import React from "react";
import { Icon, type IconName } from "./icon";
import { cn } from "@/lib/utils";

type StatusType = "pending" | "approved" | "rejected" | "review";

interface StatusIndicatorProps {
  status: StatusType;
  title: string;
  description: string;
  className?: string;
  iconClassName?: string;
}

const statusConfig: Record<
  StatusType,
  {
    icon: IconName;
    bgColor: string;
    iconColor: string;
  }
> = {
  pending: {
    icon: "warningCircle",
    bgColor: "bg-amber-100",
    iconColor: "text-amber-500",
  },
  approved: {
    icon: "checkCircle",
    bgColor: "bg-green-100",
    iconColor: "text-green-500",
  },
  rejected: {
    icon: "warningCircle",
    bgColor: "bg-red-100",
    iconColor: "text-red-500",
  },
  review: {
    icon: "warningCircle",
    bgColor: "bg-amber-100",
    iconColor: "text-amber-500",
  },
};

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status,
  title,
  description,
  className,
  iconClassName,
}) => {
  const config = statusConfig[status];

  return (
    <div className={cn("flex flex-col items-center space-y-6 py-8", className)}>
      <div
        className={cn(
          "w-20 h-20 rounded-full flex items-center justify-center mb-2",
          config.bgColor
        )}
      >
        <Icon
          name={config.icon}
          className={cn(config.iconColor, iconClassName)}
        />
      </div>

      <h1 className="text-2xl sm:text-3xl font-bold text-center">{title}</h1>

      <p className="text-center text-muted-foreground max-w-md mx-auto">
        {description}
      </p>
    </div>
  );
};

export default StatusIndicator;
