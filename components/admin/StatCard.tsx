import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  icon: LucideIcon;
  changeColor?: string;
}
export default function StatCard({
  label,
  value,
  change,
  icon: Icon,
//   changeColor = "text-white",
}: StatCardProps) {
  return (
    <div className="bg-statcard-color rounded-xl px-5 py-4 flex items-center w-full gap-3 min-w-0 overflow-hidden">
      {/* Icon */}
      <div className="w-8 h-8 rounded-sm bg-stat-color flex items-center justify-center  shrink-0">
        <Icon size={20} className="text-white" />
      </div>

      <div className="flex flex-col min-w-0 overflow-hidden">
        <p className="text-white text-xs">{label}</p>
        <p className="text-2xl text-white font-bold">{value}</p>

        {/* <p className={`text-xs whitespace-nowrap ${changeColor}`}>
            {change}
        </p> */}
        <p className="text-xs text-gray-400 whitespace-nowrap">
  {change.startsWith("+") || change.startsWith("$") ? (
    <>
      <span className="text-accent-color">{change.split(" ")[0]}</span>
      {" "}{change.split(" ").slice(1).join(" ")}
    </>
  ) : (
    change
  )}
</p>
      </div>
    </div>
  );
}
