"use client"
import { useEffect, useState } from "react"
import { getDriverProfile, getDriverMetrics } from "@/lib/api/driver"
import { getShipmentHistory } from "@/lib/api/shipments"
import DriverStatCards from "@/components/driver/DriverStatCards"
import DriverEarningsCard from "@/components/driver/DriverEarningCard"
import RecentCard from "@/components/driver/DriverRecentCard"
import AvailabilityCard from "@/components/driver/AvailabilityCard"
import DriverShipmentsTable from "@/components/driver/DriverShipmentsTable"

interface DriverProfile {
  _id?: string
  userId?: string
  licenseNumber?: string
  vehicleType?: string
  vehiclePlateNumber?: string
  isAvailable?: boolean
  user?: {
    _id?: string
    fullName?: string
    email?: string
    phoneNumber?: string
  }
}

interface Metrics {
  totalDeliveries?: number
  activeShipments?: number
  earningsToday?: number
  totalEarnings?: number
}

export default function DriverPage() {
  const [profile, setProfile] = useState<DriverProfile | null>(null)
  const [metrics, setMetrics] = useState<Metrics | null>(null)
  const [shipments, setShipments] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchData = async () => {
      try {
        // ✅ get driver profile first
        const profileData = await getDriverProfile()
        console.log("Driver profile data:", JSON.stringify(profileData, null, 2))
        setProfile(profileData?.data)

        // ✅ get userId from profile
        const userId = profileData?.data?.user?._id ||
                       profileData?.data?.userId ||
                       localStorage.getItem("userId")

        console.log("Driver userId:", userId)

        if (userId) {
          const [metricsData, historyData] = await Promise.all([
            getDriverMetrics(userId),
            getShipmentHistory(userId),
          ])

          console.log("Metrics:", JSON.stringify(metricsData, null, 2))
          console.log("History:", JSON.stringify(historyData, null, 2))

          setMetrics(metricsData?.data || null)
          setShipments(historyData?.data?.shipments || [])
        }

      } catch (error) {
        setError(error instanceof Error ? error.message : "Failed to load data")
        console.error("Driver page error:", error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  if (isLoading) return (
    <div className="flex items-center justify-center h-screen">
      <p className="text-white text-lg">Loading...</p>
    </div>
  )

  if (error) return (
    <div className="flex items-center justify-center h-screen">
      <p className="text-red-500 text-center">{error}</p>
    </div>
  )

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <DriverStatCards stats={metrics} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-4">
          <DriverEarningsCard stats={metrics} />
          <AvailabilityCard />
        </div>
        <RecentCard shipments={shipments} />
      </div>
      <DriverShipmentsTable shipments={shipments} />
    </div>
  )
}