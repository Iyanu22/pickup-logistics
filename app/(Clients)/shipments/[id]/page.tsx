"use client"
import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { BASE_URL } from "@/lib/api/config"
import { MapPin, ArrowLeft } from "lucide-react"

export default function ShipmentDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [shipment, setShipment] = useState<{
    shipmentCode?: string
    pickupAddress?: string
    dropoffAddress?: string
    status?: string
    pickupDate?: string
    packageType?: string
    weight?: number
    quantity?: number
    recipientName?: string
    recipientPhone?: string
    price?: number
    vehicleType?: string
    specialInstructions?: string
  } | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  // ✅ handlePay moved here - before useEffect
  const handlePay = () => {
    localStorage.setItem("shipmentPrice", shipment?.price?.toString() || "0")
    router.push(`/payment/${params.id}`)
  }

  useEffect(() => {
    const fetchShipment = async () => {
      try {
        const userId = localStorage.getItem("userId") || ""
        const response = await fetch(`${BASE_URL}/api/v1/shipments/history/${userId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          }
        })
        const result = await response.json()
        console.log("Shipment detail:", result)
        if (!response.ok) throw new Error(result.message || "Failed to fetch shipment")
        
        // ✅ find shipment by ID
        const shipments = result.data?.shipments || []
        const found = shipments.find((s: {_id: string}) => s._id === params.id)
        if (!found) throw new Error("Shipment not found")
        setShipment(found)

      } catch (error) {
        setError(error instanceof Error ? error.message : "Failed to load shipment")
      } finally {
        setIsLoading(false)
      }
    }
    fetchShipment()
  }, [params.id])
  // app/(Clients)/payment/[shipmentId]/page.tsx


  if (isLoading) return <p className="text-white text-center mt-10">Loading...</p>
  if (error) return <p className="text-red-500 text-center mt-10">{error}</p>

  return (
    <div className="bg-primary min-h-screen px-4 lg:px-10 py-10">
      <div className="max-w-2xl mx-auto">

        {/* Back button */}
        <button
          onClick={() => router.push("/dashboard")}
          className="flex items-center gap-2 text-white mb-8 hover:text-accent-color"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <h1 className="text-white text-[28px] font-semibold mb-6">
          Shipment Details
        </h1>

        {shipment && (
          <div className="flex flex-col gap-4">

            {/* Shipment Code */}
            <div className="bg-[#0E1A39] rounded-[12px] px-6 py-4">
              <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Shipment ID</p>
              <p className="text-white text-[18px] font-semibold">{shipment.shipmentCode}</p>
            </div>

            {/* Status */}
            <div className="bg-[#0E1A39] rounded-[12px] px-6 py-4">
              <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Status</p>
              <div className="flex items-center gap-2 bg-[#3B82F61A] py-1 px-3 rounded-[12px] w-fit">
                <div className="bg-[#3B82F6] w-3 h-3 rounded-full"></div>
                <span className="text-[#3B82F6] font-medium">{shipment.status}</span>
              </div>
            </div>

            {/* Addresses */}
            <div className="bg-[#0E1A39] rounded-[12px] px-6 py-4 flex flex-col gap-4">
              <div>
                <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Pickup Address</p>
                <div className="flex items-center gap-2 text-white">
                  <MapPin size={16} className="text-accent-color" />
                  {shipment.pickupAddress}
                </div>
              </div>
              <div>
                <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Drop-off Address</p>
                <div className="flex items-center gap-2 text-white">
                  <MapPin size={16} className="text-accent-color" />
                  {shipment.dropoffAddress}
                </div>
              </div>
            </div>

            {/* Package Details */}
            <div className="bg-[#0E1A39] rounded-[12px] px-6 py-4 grid grid-cols-2 gap-4">
              <div>
                <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Package Type</p>
                <p className="text-white">{shipment.packageType}</p>
              </div>
              <div>
                <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Weight</p>
                <p className="text-white">{shipment.weight}kg</p>
              </div>
              <div>
                <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Quantity</p>
                <p className="text-white">{shipment.quantity}</p>
              </div>
              <div>
                <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Vehicle Type</p>
                <p className="text-white capitalize">{shipment.vehicleType}</p>
              </div>
            </div>

            {/* Recipient */}
            <div className="bg-[#0E1A39] rounded-[12px] px-6 py-4 grid grid-cols-2 gap-4">
              <div>
                <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Recipient Name</p>
                <p className="text-white">{shipment.recipientName}</p>
              </div>
              <div>
                <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Recipient Phone</p>
                <p className="text-white">{shipment.recipientPhone}</p>
              </div>
            </div>

            {/* Price */}
            <div className="bg-[#0E1A39] rounded-[12px] px-6 py-4">
              <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Price</p>
              <p className="text-accent-color text-[24px] font-bold">
                ₦{shipment.price?.toLocaleString()}
              </p>
            </div>

            {/* Special Instructions */}
            {shipment.specialInstructions && (
              <div className="bg-[#0E1A39] rounded-[12px] px-6 py-4">
                <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Special Instructions</p>
                <p className="text-white">{shipment.specialInstructions}</p>
              </div>
            )}

            {/* ✅ Pay button - inside return */}
            {shipment.status === "PENDING" && (
              <button
                onClick={handlePay}
                className="w-full bg-accent-color text-white py-3 rounded-xl font-medium hover:bg-orange-600 transition mt-4"
              >
                Pay ₦{shipment.price?.toLocaleString()}
              </button>
            )}

          </div>
        )}
      </div>
    </div>
  )
}