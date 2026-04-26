"use client";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import CardHeader from "./DriverCardHeader";
import { BarChart2 } from "lucide-react";

const data = [
  { day: "Wed", value: 15000 },
  { day: "Thu", value: 18000 },
  { day: "Fri", value: 17000 },
  { day: "Sat", value: 20000 },
  { day: "Sun", value: 22000 },
  { day: "Mon", value: 21000 },
  { day: "Tue", value: 35000 },
]

// ✅ formats numbers as ₦40k ₦20k etc
const formatYAxis = (value: number) => `₦${value / 1000}0k`
interface DriverEarningsCardProps {
  stats?: {
    earningsToday?: number
  } | null
}

export default function DriverEarningsCard({ stats }: DriverEarningsCardProps) {
  return (
    <div className="overflow-hidden rounded-xl">

      {/* Title section */}
      <div className="bg-earnings-card-bg px-4 py-2 flex items-center justify-between">
        <CardHeader
          title="Earnings -  Last 7 Days"
          textColor="text-white"
          icon={BarChart2}
          iconColor="text-accent-color"
        />
      </div>

      {/* Body section */}
      <div className="bg-statcard-color px-4 pt-2 pb-4">

        {/* Total earnings */}
        <div className="flex justify-end mb-2">
          <p className="text-white font-bold text-lg">₦210,450</p>
        </div>

        <ResponsiveContainer width="100%" height={150} minWidth={0}>
          <AreaChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="driverColorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F97316" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#F97316" stopOpacity={0} />
              </linearGradient>
            </defs>

            {/* ✅ Y axis with ₦ labels */}
            <YAxis
              tickFormatter={formatYAxis}
              stroke="#6b7280"
              tick={{ fontSize: 10, fill: "#6b7280" }}
              axisLine={false}
              tickLine={false}
              width={45}
            />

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
              formatter={(value) => {
            if (value === undefined) return ["", ""]
            return [`₦${Number(value).toLocaleString()}`, "Earnings"]
}}
            />

            <Area
              type="monotone"
              dataKey="value"
              stroke="#F97316"
              strokeWidth={2}
              fill="url(#driverColorValue)"
              dot={{ fill: "#F97316", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

    </div>
  )
}