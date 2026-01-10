import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface ClientRetentionCardProps {
  retentionRate: number;
  trend: "up" | "down" | "stable";
}

export const ClientRetentionCard = ({
  retentionRate,
  trend,
}: ClientRetentionCardProps) => {
  const getTrendIcon = () => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-gray-600" />;
      case "down":
        return <TrendingDown className="h-4 w-4 text-gray-600" />;
      default:
        return <Minus className="h-4 w-4 text-gray-600" />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case "up":
        return "text-gray-600";
      case "down":
        return "text-gray-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="py-6 px-2 md:text-lg text-[1rem] flex items-center justify-center">
          Client Retention Rate
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center">
          <div className="text-4xl font-bold text-green-600 mb-2">
            {retentionRate}%
          </div>
          <div
            className={`flex items-center justify-center gap-1 text-sm ${getTrendColor()}`}
          >
            {getTrendIcon()}
            <span>Retained clients this month</span>
          </div>
          <div className="w-full bg-gray-200 h-1 rounded-full my-4">
            <div
              className="bg-green-500 h-1 rounded-full"
              style={{ width: `${retentionRate}%` }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
