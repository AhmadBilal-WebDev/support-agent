import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface CourtAttendanceCardProps {
  attendanceRate: number;
  trend: "up" | "down" | "stable";
}

export const CourtAttendanceCard = ({
  attendanceRate,
  trend,
}: CourtAttendanceCardProps) => {
  const getTrendIcon = () => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4  text-gray-600" />;
      case "down":
        return <TrendingDown className="h-4 w-4 text-gray-600" />;
      default:
        return <Minus className="h-4 w-4 text-gray-600" />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case "up":
        return " text-gray-600";
      case "down":
        return " text-gray-600";
      default:
        return " text-gray-600";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="py-6 px-2 md:text-lg text-[1rem] flex items-center justify-center">
          Court Attendance Rate
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center">
          <div className="text-4xl font-bold text-yellow-400 mb-2">
            {attendanceRate}%
          </div>
          <div
            className={`flex items-center justify-center gap-1 text-sm ${getTrendColor()}`}
          >
            {getTrendIcon()}
            <span>On time court appearance</span>
          </div>
          <div className="w-full bg-yellow-200 h-1 rounded-full my-4">
            <div
              className="bg-yellow-400 h-1 rounded-full"
              style={{ width: `${attendanceRate}%` }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
