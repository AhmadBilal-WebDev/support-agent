import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TopCity } from "@/hooks/useAnalytics";

interface TopCitiesTableProps {
  cities: TopCity[];
}

export const TopCitiesTable = ({ cities }: TopCitiesTableProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="md:text-lg text-[1rem] ">Top Cities</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {cities.map((city) => (
            <div key={city.name} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-semibold text-[10px]">
                  {city.rank}
                </div>
                <span className="text-[14px] font-semibold">{city.name}</span>
              </div>
              <span className="text-gray-600 text-[14px]">
                {city.clients} Clients
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
