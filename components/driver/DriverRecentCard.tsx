"use client"
import { Tangent, Notebook, Activity, ShipIcon } from "lucide-react"
import CardHeader from "./DriverCardHeader"

const data = [
  { name: "PK1234567896 -13 Admarity Way, Lekki Phase 1, Lagos",  fill: "#3b82f6", icon: ShipIcon, iconColor: "text-blue-400" },
  { name: "PK1234567895 - 5 Artan Avenue, Ikeja, Lagos",  fill: "#F97316", icon: Activity, iconColor: "text-accent-color" },
  { name: "PK1234567892 - 36 korodu Cresent, Yaba", fill: "#6b7280", icon: ShipIcon , iconColor: "text-blue-400" },
  { name: "PK1234567889 - 934 Egbeda Road, Egbeda, Lagos", fill: "#6b7260", icon: Tangent, iconColor: "text-red-500" },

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

          
        </div>
      </div>

    </div>
  )
}