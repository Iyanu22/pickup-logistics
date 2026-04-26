"use client"
import { useState } from "react"
import { updateAvailability } from "@/lib/api/driver"
import CardHeader from "./DriverCardHeader"
import { Notebook } from "lucide-react"

export default function AvailabilityCard() {
  const [isAvailable, setIsAvailable] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleToggle = async () => {
    setIsLoading(true)
    setError("")
    try {
      const newStatus = !isAvailable
      await updateAvailability(newStatus)
      setIsAvailable(newStatus)
      console.log("Availability updated:", newStatus)
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to update")
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="overflow-hidden">
      <div className="bg-white px-4 py-0.5">
        <CardHeader
          title="Availability"
          icon={Notebook}
          iconColor="text-blue-500"
          textColor="text-statcard-color"
          showChevron={false}
        />
      </div>

      <div className="bg-statcard-color px-4 py-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white font-medium">
              {isAvailable ? "Online" : "Offline"}
            </p>
            <p className="text-gray-400 text-xs">
              {isAvailable ? "You are available for deliveries" : "You are not available"}
            </p>
          </div>

          {/* ✅ Toggle switch */}
          <button
            onClick={handleToggle}
            disabled={isLoading}
            className={`w-14 h-7 rounded-full transition-colors duration-300 relative
              ${isAvailable ? "bg-accent-color" : "bg-gray-600"}
              disabled:opacity-50 cursor-pointer`}
          >
            <span className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform duration-300
              ${isAvailable ? "translate-x-7" : "translate-x-0.5"}`}
            />
          </button>
        </div>

        {error && <p className="text-red-500 text-xs">{error}</p>}
        {isLoading && <p className="text-gray-400 text-xs">Updating...</p>}
      </div>
    </div>
  )
}