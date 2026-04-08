import StatCard from "@/components/admin/StatCard"
// import EarningsCard from "@/components/admin/EarningsCard"
import FleetCard from "@/components/admin/FleetCard"
// import RecentCard from "@/components/admin/RecentCard"
// import SearchCard from "@/components/admin/SearchCard"
import { AlignJustify,  BadgeDollarSign,  ClipboardCheck,  Search,  UserCheck } from "lucide-react"

export default function AdminPage() {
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
 return(

 <><div className="flex gap-4">
         {stats.map((stat) => (
             <StatCard key={stat.label} label={stat.label} value={stat.value} change={stat.change} icon={stat.icon} />
         ))}

     </div><div className="grid grid-cols-2 gap-4 mt-6">
             {/* <EarningsCard /> */}
             <FleetCard />
             {/* <RecentCard /> */}
             {/* <SearchCard /> */}

         </div></>
 )
}
