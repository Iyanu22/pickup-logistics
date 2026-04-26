// components/driver/DriverStatCards.tsx
import StatCard from "@/components/admin/StatCard"
import { Truck, DollarSign, CheckCircle } from "lucide-react"

// ✅ add props interface
interface DriverStatCardsProps {
  stats?: {
    activeShipments?: number
    earningsToday?: number
    deliveries?: number
  } | null
}

export default function DriverStatCards({ stats }: DriverStatCardsProps) {
  
  // ✅ use API data if available, otherwise use fallback
  const statCards = [
    {
      label: "Active Shipments",
      value: stats?.activeShipments?.toString() ?? "4",
      change: "+ 20 shipments",
      icon: Truck,
    },
    {
      label: "Earnings Today",
      value: stats?.earningsToday ? `₦${stats.earningsToday.toLocaleString()}` : "₦15,600",
      change: "+ 210,450 this month",
      icon: DollarSign,
    },
    {
      label: "Deliveries",
      value: stats?.deliveries?.toString() ?? "16",
      change: "+ 20 shipments",
      icon: CheckCircle,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
      {statCards.map((stat) => (
        <StatCard
          key={stat.label}
          label={stat.label}
          value={stat.value}
          change={stat.change}
          icon={stat.icon}
        />
      ))}
    </div>
  )
}