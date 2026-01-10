
import { Card, CardContent } from "@/components/ui/card";
import { AnalyticsStats as AnalyticsStatsType } from "@/hooks/useAnalytics";

interface AnalyticsStatsProps {
  stats: AnalyticsStatsType;
}

export const AnalyticsStats = ({ stats }: AnalyticsStatsProps) => {
  return (
    <div className="overflow-x-auto scrollbar-hide md:overflow-visible -mx-2 px-2 md:mx-0 md:px-0">
      <div className="flex gap-4 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6 min-w-max md:min-w-0">
        {stats.map((card, index) => (
          <Card
            key={index}
            className="border-0 min-w-[240px] md:min-w-0 flex-shrink-0"
          >
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs md:text-sm font-medium text-gray-400 mb-1">
                    {card.title}
                  </p>
                  <p
                    className={`text-xl md:text-2xl font-bold ${card.textColor}`}
                  >
                    {card.value}
                  </p>
                  <p
                    className={`${card.textColor} text-[10px] md:text-[12px] mt-1`}
                  >
                    {card.description}
                  </p>
                </div>
                <div className={`${card.bgColor} p-2 rounded-md`}>
                  <div className="text-lg md:text-2xl opacity-60">
                    {card.icon}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
