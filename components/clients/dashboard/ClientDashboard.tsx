"use client"
import { useRouter } from "next/navigation" 
import { useEffect, useState } from "react"
import Image from "next/image"
import { MapPin, Plus, Search } from "lucide-react"
import { Button } from "../../ui/button"
import { cancelShipment } from "@/lib/api/shipments"
import { getShipmentStats, getShipmentHistory } from "@/lib/api/client"
import Link from "next/link"
import TruckWhite from '../../../public/icons/Truck-white.svg'
import DeliveryBox from '../../../public/icons/DeliveryBox-white.svg'
import DeliverWhite from '../../../public/icons/Deliver-white.svg'
import Cancelled from '../../../public/icons/Cancelled.svg'



// types
interface ShipmentStats {
  total?: number
  active?: number
  delivered?: number
  cancelled?: number
}

interface Shipment {
   _id: string
  shipmentCode: string
  pickupAddress: string      // ✅ plain string
  dropoffAddress: string     // ✅ plain string
  status: string
  pickupDate: string         // ✅ pickupDate not createdAt
  packageType: string
  recipientName: string
  price: number
}

const ClientDashboard = () => {
     const router = useRouter()
  const [stats, setStats] = useState<ShipmentStats | null>(null)
  const [shipments, setShipments] = useState<Shipment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [userName, setUserName] = useState("User")

  const handleCancel = async (shipmentId: string) => {
      // ✅ ask for reason
  const reason = prompt("Please provide a reason for cancellation:")
  
  if (!reason) return  // ✅ user cancelled the prompt

    if (!confirm("Are you sure you want to cancel this shipment?")) return
    
    try {
      await cancelShipment(shipmentId, reason)
      // ✅ refresh list after cancel
      const userId = localStorage.getItem("userId") || ""
      const historyData = await getShipmentHistory(userId)
      setShipments(historyData?.data?.shipments || [])
    } catch (error) {
      console.error("Cancel error:", error)
    }
  }
  useEffect(() => {
    const fetchData = async () => {
      try {
        const userId = localStorage.getItem("userId") || ""
        const userStr = localStorage.getItem("user")
        if (userStr) {
          const user = JSON.parse(userStr)
          setUserName(user.fullName?.split(" ")[0] || "User")
        }

        if (userId) {
          const [statsData, historyData] = await Promise.all([
            getShipmentStats(userId),
            getShipmentHistory(userId),
          ])
          console.log("History data:", JSON.stringify(historyData, null, 2)) 
        //   setStats(statsData?.data || statsData)
        setStats(statsData?.data?.stats || null)
          setShipments(historyData?.data?.shipments || historyData?.data || [])
            console.log("Stats:", statsData?.data?.stats)
            console.log("Shipments:", historyData)
        }
      } catch (error) {
        setError(error instanceof Error ? error.message : "Failed to load data")
        console.error(error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  if (isLoading) return (
    <div className="flex items-center justify-center h-screen bg-primary">
      <p className="text-white text-lg">Loading...</p>
    </div>
  )

  return (
    <div className="bg-primary relative flex flex-col gap-12.5 pt-8 pb-15 px-4 lg:px-10">
      
      {/* Header */}
      <div className="max-w-360 w-full mx-auto flex flex-col lg:flex-row gap-6 justify-between">
        <div className="flex flex-col gap-1 md:gap-3">
          <h2 className="heading-2 text-neutral-color">
            Welcome back, {userName}!  {/* ✅ dynamic name */}
          </h2>
          <p className="text-[#F3F4F6CC] text-[20px] font-medium">
            Manage your shipments and pickups here
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-6 md:gap-10">
          <Button variant="default" className="px-8.5 py-5"
             onClick={() => router.push("/schedule-pickup")}>
            <Plus />
            Schedule Pickup
          </Button>
          <Button variant="outline" className="px-8.5 py-5"
            onClick={() => router.push("/track-shipment")} >
            <Plus />
            Track Shipment
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-360 w-full mx-auto flex flex-col">
        <div className="max-w-256.5 h-15.5 bg-[#F3F4F64D] flex items-center px-4 rounded-lg gap-3">
          <Search className="size-7 text-[#FFFFFF80]" />
          <input
            placeholder="Search Shipments, Orders, Or Tracking IDs..."
            className="bg-transparent text-white placeholder:text-[#FFFFFF80] outline-none w-full text-[18px]"
          />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="w-full max-w-360 mx-auto overflow-x-auto">
        <div className="relative w-full grid gap-6.5 grid-cols-4 min-w-305">
          
          {/* Total Shipments */}
          <div className="bg-[#0E1A39] flex flex-col gap-4.75 rounded-[12px] pt-6 pb-7.25 px-7">
            <div className="bg-[#3B82F633] w-14.5 h-14.5 rounded-[12px] grid place-content-center">
              <Image src={TruckWhite} alt="Truck White Icon" />
            </div>
            <div className="flex flex-col gap-2.25">
              <h4 className="text-subtext text-[24px] font-medium">Total Shipments</h4>
              <p className="text-white text-[24px] font-semibold">
                {stats?.total ?? "0"}  {/* ✅ dynamic */}
              </p>
            </div>
          </div>

          {/* Active Deliveries */}
          <div className="bg-[#0E1A39] flex flex-col gap-4.75 rounded-[12px] pt-6 pb-7.25 px-7">
            <div className="bg-[#3B82F633] w-14.5 h-14.5 rounded-[12px] grid place-content-center">
              <Image src={DeliveryBox} alt="Delivery Box Icon" />
            </div>
            <div className="flex flex-col gap-2.25">
              <h4 className="text-subtext text-[24px] font-medium">Active Deliveries</h4>
              <p className="text-white text-[24px] font-semibold">
                {stats?.active ?? "0"}  {/* ✅ dynamic */}
              </p>
            </div>
          </div>

          {/* Delivered */}
          <div className="bg-[#0E1A39] flex flex-col gap-4.75 rounded-[12px] pt-6 pb-7.25 px-7">
            <div className="bg-[#3B82F633] w-14.5 h-14.5 rounded-[12px] grid place-content-center">
              <Image src={DeliverWhite} alt="Delivered White Icon" />
            </div>
            <div className="flex flex-col gap-2.25">
              <h4 className="text-subtext text-[24px] font-medium">Delivered</h4>
              <p className="text-white text-[24px] font-semibold">
                {stats?.delivered ?? "0"}  {/* ✅ dynamic */}
              </p>
            </div>
          </div>

          {/* Cancelled */}
          <div className="bg-[#0E1A39] flex flex-col gap-4.75 rounded-[12px] pt-6 pb-7.25 px-7">
            <div className="bg-[#3B82F633] w-14.5 h-14.5 rounded-[12px] grid place-content-center">
              <Image src={Cancelled} alt="Cancelled Icon" />
            </div>
            <div className="flex flex-col gap-2.25">
              <h4 className="text-subtext text-[24px] font-medium">Cancelled</h4>
              <p className="text-white text-[24px] font-semibold">
                {stats?.cancelled ?? "0"}  {/* ✅ dynamic */}
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Table */}
      <div className="w-full max-w-360 mx-auto flex flex-col gap-5 md:gap-9.5">
        <h2 className="text-white text-[28px] font-semibold">Recent Shipments</h2>

        {error && <p className="text-red-500">{error}</p>}

        <div className="overflow-x-auto">
          <table className="w-full border-separate border-spacing-0 min-w-305">
            <thead>
              <tr className="bg-[#FFFFFF26] rounded-t-[24px]">
                <th className="text-white text-[18px] font-semibold pl-10.5 py-7 text-left rounded-tl-[24px]">SHIPMENT ID</th>
                <th className="text-white text-[18px] font-semibold text-left py-7">PICKUP LOCATION</th>
                <th className="text-white text-[18px] font-semibold text-left py-7">DESTINATION</th>
                <th className="text-white text-[18px] font-semibold text-left py-7">STATUS</th>
                <th className="text-white text-[18px] font-semibold text-left py-7">DELIVERY DATE</th>
                <th className="text-white text-[18px] font-semibold text-left py-7 rounded-tr-[24px]">ACTION</th>
              </tr>
            </thead>
           <tbody>
  {shipments.length > 0 ? (
    shipments.map((shipment) => (
      <tr key={shipment._id} className="hover:bg-white/5">
        
        {/* Shipment ID */}
        <td className="text-white text-[14px] font-semibold pl-10.5 py-4">
          {shipment.shipmentCode}  {/* ✅ use shipmentCode */}
        </td>

        {/* Pickup Location */}
        <td className="text-[#FFFFFF99] text-[14px] font-medium py-4">
          <div className="flex flex-row gap-2.5">
            <MapPin size={18} />
            {shipment.pickupAddress}  {/* ✅ plain string */}
          </div>
        </td>

        {/* Destination */}
        <td className="text-[#FFFFFF99] text-[14px] font-medium py-4">
          <div className="flex flex-row gap-2.5">
            <MapPin size={18} />
            {shipment.dropoffAddress}  {/* ✅ plain string */}
          </div>
        </td>

        {/* Status */}
        <td className="text-[14px] font-medium py-4">
          <div className="flex flex-row items-center gap-2.5 bg-[#3B82F61A] py-0.5 px-2.5 rounded-[12px] w-fit">
            <div className="bg-[#3B82F6] w-3 h-3 rounded-full"></div>
            <span className="text-[#3B82F6]">{shipment.status}</span>
          </div>
        </td>

        {/* Delivery Date */}
        <td className="text-[#FFFFFF99] text-[14px] font-medium py-4">
          {shipment.pickupDate   // ✅ use pickupDate
            ? new Date(shipment.pickupDate).toLocaleDateString("en-US", {
                month: "short", day: "numeric", year: "numeric"
              })
            : "N/A"}
        </td>

        {/* Action */}
        <td className="text-[14px] font-medium py-4">
  <div className="flex items-center gap-3">
    <Link
      href={`/shipments/${shipment._id}`}
      className="text-[#3B82F6]"
    >
      VIEW DETAILS
    </Link>
    {shipment.status === "PENDING" && (
      <button
        onClick={() => handleCancel(shipment._id)}
        className="text-red-400 hover:text-red-500 cursor-pointer"
      >
        CANCEL
      </button>
    )}
  </div>
</td>


      </tr>
    ))
  ) : (
    <tr>
      <td colSpan={6} className="text-center text-white py-10">
        No shipments found
      </td>
    </tr>
  )}
</tbody>
          </table>
        </div>
      </div>

    </div>
  )
}

export default ClientDashboard