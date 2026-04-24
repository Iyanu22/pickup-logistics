// app/(DriverDashboard)/driver/page.tsx
import DriverStatCards from "@/components/driver/DriverStatCards"
import DriverEarningsCard from "@/components/driver/DriverEarningCard"
import RecentShipmentsCard from "@/components/driver/DriverRecentCard"
import AvailabilityCard from "@/components/driver/AvailabilityCard"
import DriverShipmentsTable from "@/components/driver/DriverShipmentsTable"

export default function DriverPage() {
  return (
    <div className="flex flex-col gap-4 md:gap-6">
      
      {/* Stat Cards */}
      <DriverStatCards />

      {/* Middle section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-4">
          <DriverEarningsCard />
          <AvailabilityCard />
        </div>
        <RecentShipmentsCard />
      </div>

      {/* Shipments Table */}
      <DriverShipmentsTable />

    </div>
  )
}