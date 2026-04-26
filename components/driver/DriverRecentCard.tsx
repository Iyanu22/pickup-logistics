"use client"
import { Tangent, Notebook, Activity, ShipIcon } from "lucide-react"
import CardHeader from "./DriverCardHeader"

// ✅ fallback data when API is not ready
const fallbackData = [
  { name: "PK1234567896 -13 Admarity Way, Lekki Phase 1, Lagos", icon: ShipIcon, iconColor: "text-blue-400" },
  { name: "PK1234567895 - 5 Artan Avenue, Ikeja, Lagos", icon: Activity, iconColor: "text-accent-color" },
  { name: "PK1234567892 - 36 korodu Cresent, Yaba", icon: ShipIcon, iconColor: "text-blue-400" },
  { name: "PK1234567889 - 934 Egbeda Road, Egbeda, Lagos", icon: Tangent, iconColor: "text-red-500" },
]

// ✅ icons to cycle through
const icons = [ShipIcon, Activity, ShipIcon, Tangent]
const iconColors = ["text-blue-400", "text-accent-color", "text-blue-400", "text-red-500"]

// ✅ add props interface
interface Shipment {
  id: string
  deliveryAddress?: string
  destination?: string
  status?: string
}

interface RecentCardProps {
  shipments?: Shipment[]
}

export default function RecentCard({ shipments }: RecentCardProps) {

  // ✅ use API data if available, otherwise use fallback
  const hasData = shipments && shipments.length > 0

  return (
    <div className="overflow-hidden">
      
      {/* Title */}
      <div className="bg-white px-4 py-0.5">
        <CardHeader
          title="Recent Shipments"
          action="View All"
          icon={Notebook}
          iconColor="text-blue-500"
          textColor="text-statcard-color"
          buttonSize="text-statcard-color text-md flex flex-row items-center gap-1 pr-4 font-extrabold cursor-pointer"
          showChevron={true}
        />
      </div>

      {/* Body */}
      <div className="bg-statcard-color px-4 py-3">
        <div className="flex flex-col gap-3">

          {hasData ? (
            // ✅ real API data
            shipments.slice(0, 4).map((shipment, index) => {
              const Icon = icons[index % icons.length]
              const iconColor = iconColors[index % iconColors.length]
              return (
                <div key={shipment.id} className="flex items-center gap-2">
                  <Icon size={16} className={iconColor} />
                  <span className="text-white text-sm font-normal">
                    {shipment.id} - {shipment.deliveryAddress || shipment.destination || "N/A"}
                  </span>
                </div>
              )
            })
          ) : (
            // ✅ fallback hardcoded data
            fallbackData.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.name} className="flex items-center gap-2">
                  <Icon size={16} className={item.iconColor} />
                  <span className="text-white text-sm font-normal">
                    {item.name}
                  </span>
                </div>
              )
            })
          )}

        </div>
      </div>

    </div>
  )
}