import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { ReactNode } from "react";

interface DashboardOverviewProps {
  title: string;
  description: string;
  showButton?: boolean;
  buttonText?: string;
  buttonIcon?: ReactNode;
  buttonVariant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
  buttonClassName?: string;
  handleClick?: () => void;
  children?: ReactNode;
}

export const DashboardOverview = ({
  title,
  description,
  showButton = false,
  buttonText = "Add Item",
  buttonIcon = <Plus className="h-4 w-4 sm:h-2 sm:w-2 " />,
  buttonVariant = "default",
  buttonClassName = "bg-green-600 hover:bg-green-700 text-[10px] md:text-[14px] py-[0px]",
  handleClick,
  children,
}: DashboardOverviewProps) => {
  return (
    <div className="flex flex-row md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 className="lg:text-2xl md:text-[1.5rem] text-[1.1rem] font-bold">
          {title}
        </h1>
        <p className=" lg:text-[16px] md:text-[14px] text-[10px] ">
          {description}
        </p>
      </div>

      {children ? (
        <div className="flex items-center gap-1">{children}</div>
      ) : showButton && handleClick ? (
        <Button
          onClick={handleClick}
          variant={buttonVariant}
          className={buttonClassName}
        >
          {buttonIcon}
          {buttonText}
        </Button>
      ) : null}
    </div>
  );
};

