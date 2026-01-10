interface StatCardProps {
  title: string;
  subtitle: string;
  value: string | number;
  color: "green" | "blue" | "red" | "orange";
  icon: string;
}

export const StatCard = ({
  title,
  subtitle,
  value,
  color,
  icon,
  description,
  textColor
}: StatCardProps) => {
 
  return (
    <div className="bg-white rounded-lg p-4 border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
          <p className={`text-[14px]  ${textColor}` }>{description}</p>
        </div>
        <div
          className="w-12 h-12 rounded-lg flex items-center justify-center bg-green-100"
        >
          <span className="text-xl">{icon}</span>
        </div>
      </div>
    </div>
  );
};
