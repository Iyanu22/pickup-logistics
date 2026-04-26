"use client"
import CardHeader from "./DriverCardHeader"
import { List } from "lucide-react"

// ✅ fallback data
const fallbackShipments = [
  { id: "PK1234567890", pickupAddress: "12 Admality Way", deliveryAddress: "Lekki Phase 1, Lagos", status: "In Transit", earnings: 3000, action: "View" },
  { id: "PK1234567866", pickupAddress: "5 Allen Avenue", deliveryAddress: "Ikeja, Lagos", status: "In Transit", earnings: 4200, action: "View" },
  { id: "PK1234567892", pickupAddress: "36 Ikorodu Cresent", deliveryAddress: "Th, Township", status: "In Transit", earnings: 4600, action: "View" },
  { id: "PK1234567899", pickupAddress: "934 Egbeda Road", deliveryAddress: "Egebs Lagos", status: "Failed", earnings: 3000, action: "View" },
]

const statusStyles: Record<string, string> = {
  "In Transit": "bg-blue-600 text-white",
  "Pending": "bg-blue-900 text-white",
  "Delivered": "bg-blue-500 text-white",
  "Failed": "bg-red-500 text-white",
}

// ✅ props interface
interface Shipment {
  id: string
  pickupAddress?: string
  deliveryAddress?: string
  status: string
  earnings?: number
  action?: string
}

interface DriverShipmentsTableProps {
  shipments?: Shipment[]
}

export default function DriverShipmentsTable({ shipments }: DriverShipmentsTableProps) {
  
  // ✅ use API data if available, otherwise fallback
  const data = shipments && shipments.length > 0 ? shipments : fallbackShipments

  return (
    <div className="overflow-hidden mt-3">
      {/* Title */}
      <div className="bg-white px-4 py-2">
        <CardHeader
          title="My Shipments"
          action="View All"
          icon={List}
          showChevron={true}
          buttonSize="text-gray-800 text-xs flex flex-row items-center gap-1 cursor-pointer font-semibold"
        />
      </div>

      {/* Table - desktop */}
      <div className="bg-statcard-color overflow-x-auto hidden md:block">
        <table className="w-full text-sm min-w-150">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left px-4 py-3 text-white font-medium">Shipment ID</th>
              <th className="text-left px-4 py-3 text-white font-medium">Pickup Address</th>
              <th className="text-left px-4 py-3 text-white font-medium">Delivery Address</th>
              <th className="text-left px-4 py-3 text-white font-medium">Status</th>
              <th className="text-left px-4 py-3 text-white font-medium">Earnings</th>
              <th className="text-left px-4 py-3 text-white font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((shipment) => (
              <tr
                key={shipment.id}
                className="border-b border-white/10 hover:bg-white/5 transition"
              >
                <td className="px-4 py-4 text-white">{shipment.id}</td>
                <td className="px-4 py-4 text-white">{shipment.pickupAddress || "-"}</td>
                <td className="px-4 py-4 text-white">{shipment.deliveryAddress || "-"}</td>
                <td className="px-4 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[shipment.status] || "bg-gray-500 text-white"}`}>
                    {shipment.status}
                  </span>
                </td>
                <td className="px-4 py-4 text-white">
                  ₦{shipment.earnings?.toLocaleString() || "0"}
                </td>
                <td className="px-4 py-4">
                  <span className="text-accent-color text-xs cursor-pointer hover:underline">
                    {shipment.action || "View"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="bg-statcard-color md:hidden">
        {data.map((shipment) => (
          <div
            key={shipment.id}
            className="border-b border-white/10 px-4 py-4 flex flex-col gap-2"
          >
            {/* Row 1 - ID and Action */}
            <div className="flex items-center justify-between">
              <p className="text-white text-xs font-bold">{shipment.id}</p>
              <span className="text-accent-color text-xs cursor-pointer hover:underline">
                {shipment.action || "View"}
              </span>
            </div>

            {/* Row 2 - Pickup and Delivery */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-xs">Pickup</p>
                <p className="text-white text-xs">{shipment.pickupAddress || "-"}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-xs">Delivery</p>
                <p className="text-white text-xs">{shipment.deliveryAddress || "-"}</p>
              </div>
            </div>

            {/* Row 3 - Status and Earnings */}
            <div className="flex items-center justify-between">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[shipment.status] || "bg-gray-500 text-white"}`}>
                {shipment.status}
              </span>
              <p className="text-white text-xs">
                ₦{shipment.earnings?.toLocaleString() || "0"}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="bg-statcard-color flex items-center justify-between px-4 py-3 border-t border-white/10">
        <p className="text-gray-400 text-xs">
          Showing {data.length} of {data.length} - Shipments
        </p>
        <div className="flex items-center gap-1">
          {[1, 2, 3].map((page) => (
            <button
              key={page}
              className={`w-7 h-7 rounded text-xs cursor-pointer
                ${page === 1 ? "bg-accent-color text-white" : "text-gray-400 hover:bg-white/10"}`}
            >
              {page}
            </button>
          ))}
          <button className="w-7 h-7 rounded text-xs text-gray-400 hover:bg-white/10 cursor-pointer">...</button>
          <button className="w-7 h-7 rounded text-xs text-gray-400 hover:bg-white/10 cursor-pointer">›</button>
        </div>
      </div>
    </div>
  )
}