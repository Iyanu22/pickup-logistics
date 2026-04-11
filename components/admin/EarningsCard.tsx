"use client";
import {
  AreaChart,
  Area,
  XAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import CardHeader from "./CardHeader";
import { DollarSign } from "lucide-react";

const data = [
  { day: "Wed", value: 300 },
  { day: "Thu", value: 250 },
  { day: "Fri", value: 400 },
  { day: "Sun", value: 280 },
  { day: "Sat", value: 350 },
  { day: "Mon", value: 320 },
  { day: "Tue", value: 500 },
];

export default function EarningsCard() {
  return (
    <div className="overflow-hidden">
      {/* Title section */}
      <div className="bg-earnings-card-bg px-4 py-0.5">
        <CardHeader title="Earnings" textColor="text-white" icon={DollarSign} 
        iconColor="text-orange-400" action="..."
        buttonSize="text-white text-xl flex items-center gap-1 pr-4 font-extrabold cursor-pointer"
        />
      </div>

      {/* Body section */}
      <div className="bg-statcard-color px-4 py-1">
        <p className="text-white text-sm">Last 7 Days</p>
        
        <ResponsiveContainer width="100%" height={110}>
          <AreaChart data={data}>
            <defs>
              {/* gradient fill under the line */}
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F97316" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#F97316" stopOpacity={0} />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="day"
              stroke="#6b7280"
              tick={{ fontSize: 11, fill: "#6b7280" }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#1a2550",
                border: "none",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "#fff" }}
              itemStyle={{ color: "#F97316" }}
            />

            <Area
              type="monotone"
              dataKey="value"
              stroke="#F97316"
              strokeWidth={2}
              fill="url(#colorValue)"
              dot={{ fill: "#F97316", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </AreaChart>
        </ResponsiveContainer>
        </div>
      </div>
   
  );
}
