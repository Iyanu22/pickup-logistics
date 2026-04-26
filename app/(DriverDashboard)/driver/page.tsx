"use client"
import { useEffect, useState } from "react"
import { getDriverProfile } from "@/lib/api/driver"
import DriverStatCards from "@/components/driver/DriverStatCards"
import DriverEarningsCard from "@/components/driver/DriverEarningCard"
import RecentCard from "@/components/driver/DriverRecentCard"
import AvailabilityCard from "@/components/driver/AvailabilityCard"
import DriverShipmentsTable from "@/components/driver/DriverShipmentsTable"

export default function DriverPage() {
  const [profile, setProfile] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchData = async () => {
      try {
        const profileData = await getDriverProfile()
        console.log("Driver profile:", profileData)
        setProfile(profileData)
      } catch (error) {
        setError(error instanceof Error ? error.message : "Failed to load data")
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  if (isLoading) return <p className="text-white text-center mt-10">Loading...</p>
  if (error) return <p className="text-red-500 text-center mt-10">{error}</p>

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <DriverStatCards stats={null} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-4">
          <DriverEarningsCard stats={null} />
          <AvailabilityCard />
        </div>
        <RecentCard shipments={[]} />
      </div>
      <DriverShipmentsTable shipments={[]} />
    </div>
  )
}