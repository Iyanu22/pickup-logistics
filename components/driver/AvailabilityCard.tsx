// components/driver/AvailabilityCard.tsx
"use client"
import { useState } from "react"
import { WifiOff, Search } from "lucide-react"

export default function AvailabilityCard() {
  const [isOnline, setIsOnline] = useState(false)

  return (
    <div className="bg-statcard-color rounded-xl p-4">
      
      {/* Availability toggle */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <WifiOff size={16} className="text-gray-400" />
          <span className="text-white text-sm font-medium">Availability</span>
        </div>
        {/* Toggle switch */}
        <button
          onClick={() => setIsOnline(!isOnline)}
          className={`w-12 h-6 rounded-full transition-colors relative ${
            isOnline ? "bg-accent-color" : "bg-gray-600"
          }`}
        >
          <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${
            isOnline ? "translate-x-6" : "translate-x-0.5"
          }`} />
        </button>
      </div>

      {/* Search + Go Online */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg flex-1">
          <Search size={14} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search by shipment ID..."
            className="bg-transparent text-xs text-white placeholder-gray-400 outline-none w-full"
          />
        </div>
        <button className="bg-accent-color text-white text-xs px-4 py-2 rounded-lg font-medium whitespace-nowrap">
          Go Online
        </button>
      </div>

    </div>
  )
}