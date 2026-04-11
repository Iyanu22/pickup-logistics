"use client"
import { PieChart, Pie, ResponsiveContainer } from "recharts"
import { Search, Activity, WifiOff } from "lucide-react"
import CardHeader from "./CardHeader"

const data = [
  { name: "Available", value: 124, fill: "#3b82f6", icon: Search, iconColor: "text-blue-400" },
  { name: "Active", value: 23, fill: "#F97316", icon: Activity, iconColor: "text-accent-color" },
  { name: "Offline", value: 12, fill: "#6b7280", icon: WifiOff, iconColor: "text-gray-400" },
]

export default function SearchCard() {
  return (
    <div className="overflow-hidden">

      {/* Title */}
      <div className="bg-earnings-card-bg px-4 py-0.5">
        <CardHeader 
          title="Search by shipment ID..." 
          action="View All" 
          icon={Search}
          iconColor="text-accent-color" 
          textColor="text-white"
          buttonSize="text-white text-md flex flex-row items-center gap-1 pr-4 font-extrabold cursor-pointer"
          showChevron={true}
        />
      </div>

      {/* Body */}
      <div className="bg-statcard-color px-4 py-4">
        <div className="flex items-center justify-between">

          {/* Left - stats list */}
          <div className="flex flex-col gap-3">
            {data.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.name} className="flex items-center gap-2">
                  <Icon size={16} className={item.iconColor} />
                  <span className="text-white text-sm">
                    <span className="font-bold">{item.value}</span>
                    {" "}{item.name}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Donut chart */}
          <div className="relative w-32 h-32">   {/* ✅ relative wrapper */}
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={55}
                  dataKey="value"
                  strokeWidth={0}
                  stroke="none"
                />
              </PieChart>
            </ResponsiveContainer>

            {/* ✅ center text INSIDE relative wrapper */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-white text-xs">Drivers</p>
              <p className="text-white font-bold text-xl">124</p>
            </div>
          </div> 

        </div>  
      </div> 

    </div> 
  )
}