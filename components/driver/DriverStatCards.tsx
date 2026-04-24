// components/driver/DriverStatCards.tsx
import StatCard from "@/components/admin/StatCard"
import { Truck, DollarSign, CheckCircle } from "lucide-react"

const stats = [
  {
    label: "Active Shipments",
    value: "4",
    change: "+ 20 shipments",
    icon: Truck,
  },
  {
    label: "Earnings Today",
    value: "₦15,600",
    change: "+ 210,450 this month",
    icon: DollarSign,
  },
  {
    label: "Deliveries",
    value: "16",
    change: "+ 20 shipments",
    icon: CheckCircle,
  },
]

export default function DriverStatCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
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
  )
}