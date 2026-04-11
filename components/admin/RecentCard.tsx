"use client"
import { Tangent, Search, Notebook, Activity, ShipIcon } from "lucide-react"
import CardHeader from "./CardHeader"

const data = [
  { name: "Shipment Pk1234567890 was delivered 2mins ago",  fill: "#3b82f6", icon: ShipIcon, iconColor: "text-blue-400" },
  { name: "New pickup request from Chioma Nwoye 10mins ago",  fill: "#F97316", icon: Activity, iconColor: "text-accent-color" },
  { name: "Shipment PK1234567885 is in transit 25mins ago", fill: "#6b7280", icon: ShipIcon , iconColor: "text-blue-400" },
  { name: "Delivered Failed for PK1234567880 1hour ago", fill: "#6b7260", icon: Tangent, iconColor: "text-red-500" },

]

export default function RecentCard() {
  return (
    <div className="overflow-hidden">
      
      {/* Section 1 - Title with its own background */}
      <div className="bg-white px-4 py-0.5">
        <CardHeader title="Recent Activities" action="View All" icon={Notebook} 
        iconColor="text-blue-500" textColor="text-statcard-color"
        buttonSize="text-statcard-color text-md flex flex-row items-center gap-1 pr-4 font-extrabold cursor-pointer"
        showChevron={true} chevronColor="text-statcard-color"
        />
      </div>

      {/* Section 2 - Body with its own background */}
      <div className="bg-statcard-color px-4 py-3">
        <div className="flex items-center justify-between">

          {/* Left - stats list */}
          <div className="flex flex-col gap-3">
            {data.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.name} className="flex items-center gap-2">
                  <Icon size={16} className={item.iconColor} />
                  <span className="text-white text-sm">
                    <span className="font-normal">{item.name}</span>
                   
                  </span>
                </div>
              )
            })}
          </div>

          {/* Donut chart */}
          {/* <div className="relative w-32 h-32">
            <ResponsiveContainer width="100%" height="100%">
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
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-white text-xs">Drivers</p>
              <p className="text-white font-bold text-xl">124</p>
            </div>
          </div> */}

        </div>
      </div>

    </div>
  )
}