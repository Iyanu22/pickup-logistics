import StatCard from "@/components/admin/StatCard"
import FleetCard from "@/components/admin/FleetCard"
import { AlignJustify, BadgeDollarSign, ClipboardCheck, UserCheck } from "lucide-react"
import EarningsCard from "@/components/admin/EarningsCard"
import SearchCard from "@/components/admin/SearchCard"
import RecentCard from "@/components/admin/RecentCard"
import ShipmentsTable from "@/components/admin/ShipmentsTable"
import { adminGetShipments } from "@/lib/api/admin"

// ✅ moved outside component - never recreated
const stats = [
  {
    label: "Total",
    value: "1,532",
    change: "+ 125 this week",
    icon: AlignJustify,
  },
  {
    label: "Active",
    value: "124",
    change: "+ 24 today",
    icon: UserCheck,
  },
  {
    label: "Available",
    value: "124",
    change: "$ 845.25 today",
    icon: ClipboardCheck,
  },
  {
    label: "Revenue",
    value: "524,750",
    change: "+ 12 today",
    icon: BadgeDollarSign,
  },
]

export default function AdminPage() {
  return (
    <div className="flex flex-col gap-4 md:gap-6">

      {/* Stat Cards - 2 cols mobile, 4 cols desktop */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {stats.map((stat) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            change={stat.change}
            icon={stat.icon}
          />
        ))}
      </div>

      {/* Dashboard Cards - 1 col mobile, 2 cols desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        <EarningsCard />
        <FleetCard />
        <SearchCard />
        <RecentCard />
      </div>

      {/* Shipments Table */}
      <ShipmentsTable />

    </div>
  )
}