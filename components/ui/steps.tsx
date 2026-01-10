import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface Step {
  title: string;
  description: string;
}

interface StepsProps {
  steps: Step[];
  currentStep: number;
  className?: string;
}

export function Steps({ steps, currentStep, className }: StepsProps) {
  return (
    <div className={cn("w-full", className)}>
      <div className="flex justify-between items-start gap-1 sm:gap-4">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;

          return (
            <div
              key={step.title}
              className={cn(
                "flex flex-col items-center relative min-w-0 flex-1",
                "px-1 sm:px-0"
              )}
            >
              {/* Connector Line */}
              {index !== steps.length - 1 && (
                <div
                  className={cn(
                    "absolute top-3 sm:top-4 left-[calc(50%+0.75rem)] sm:left-[calc(50%+1rem)] w-[calc(100%-1.5rem)] sm:w-[calc(100%-2rem)] h-[1px] sm:h-[2px] transition-colors duration-300",
                    isCompleted ? "bg-primary" : "bg-muted"
                  )}
                />
              )}

              {/* Step Circle */}
              <div
                className={cn(
                  "w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 rounded-full flex items-center justify-center relative z-10 transition-all duration-300 shadow-sm",
                  isCompleted
                    ? "bg-primary text-primary-foreground shadow-primary/20"
                    : isCurrent
                    ? "border-2 border-primary bg-background shadow-primary/10"
                    : "border-2 border-muted bg-background"
                )}
              >
                {isCompleted ? (
                  <Check className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                ) : (
                  <span
                    className={cn(
                      "text-[10px] sm:text-xs lg:text-sm font-medium",
                      isCurrent ? "text-primary" : "text-muted-foreground"
                    )}
                  >
                    {index + 1}
                  </span>
                )}
              </div>

              {/* Step Title */}
              <div className="mt-1 sm:mt-2 lg:mt-3 text-center px-0.5">
                <div
                  className={cn(
                    "text-[10px] sm:text-xs lg:text-sm font-medium transition-colors duration-300 leading-tight",
                    isCurrent ? "text-primary" : "text-muted-foreground",
                    "max-w-[60px] sm:max-w-none truncate"
                  )}
                  title={step.title}
                >
                  {step.title}
                </div>
                <div className="text-[8px] sm:text-xs text-muted-foreground mt-0.5 sm:mt-1 hidden sm:block leading-tight">
                  {step.description}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
