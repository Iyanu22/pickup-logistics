"use client"
import { useState } from "react"
import Image from "next/image"
import { BASE_URL } from "@/lib/api/config"
import { MapPin } from "lucide-react"
import BigBox from '../../../public/icons/Big-box.svg'
import GlobalShippingWhite from '../../../public/icons/Global-white.svg'
import NoteWhite from '../../../public/icons/Note-white.svg'

// ✅ shipment type
interface Shipment {
  shipmentCode: string
  pickupAddress: string
  dropoffAddress: string
  status: string
  pickupDate: string
  recipientName: string
  vehicleType: string
  price: number
}

const TrackShipment = () => {
  const [trackingId, setTrackingId] = useState("")
  const [shipment, setShipment] = useState<Shipment | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSearch = async () => {
    if (!trackingId.trim()) {
      setError("Please enter a tracking ID")
      return
    }
    setIsLoading(true)
    setError("")
    setShipment(null)

    try {
      // ✅ search by shipment code in history
      const userId = localStorage.getItem("userId") || ""
      const response = await fetch(
        `${BASE_URL}/api/v1/shipments/history/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      )
      const result = await response.json()
      console.log("Track result:", result)

      if (!response.ok) throw new Error(result.message || "Failed to fetch")

      // ✅ find shipment by shipmentCode
      const shipments = result.data?.shipments || []
      const found = shipments.find(
        (s: Shipment & { shipmentCode: string }) =>
          s.shipmentCode.toLowerCase() === trackingId.toLowerCase()
      )

      if (!found) throw new Error("Shipment not found. Check your tracking ID.")
      setShipment(found)

    } catch (error) {
      setError(error instanceof Error ? error.message : "Shipment not found")
    } finally {
      setIsLoading(false)
    }
  }

  // ✅ handle enter key press
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch()
  }

  return (
    <div className="bg-primary relative flex flex-col pt-15 pb-33.75">
      {/* Hero Section */}
      <div className="track-hero relative h-[85vh] lg:h-[90vh] w-full">
        <div className="bg-[#060C1CB2] h-[85vh] lg:h-[90vh] w-full flex flex-col items-center justify-center px-4 lg:px-10 gap-6">
          
          {/* Search Input */}
          <div className="max-w-256.5 w-full bg-white flex items-center rounded-[24px] px-5 h-19.75 gap-3">
            <input
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              onKeyPress={handleKeyPress}  // ✅ enter key support
              placeholder="Input Tracking ID e.g PKP-20260426-XOQ920KE"
              className="flex-1 text-[#060C1C99] text-[18px] outline-none bg-transparent"
            />
            <button
              onClick={handleSearch}
              disabled={isLoading}
              className="bg-accent-color text-white py-3 px-8 rounded-[12px] text-[18px] font-medium disabled:opacity-50 shrink-0"
            >
              {isLoading ? "Searching..." : "Search"}
            </button>
          </div>

          <p className="text-center text-white text-[20px] font-medium">
            Track shipment / Find and ship a product using Tracking ID
          </p>

          {/* ✅ error message */}
          {error && (
            <p className="text-red-400 text-sm bg-red-500/10 px-4 py-2 rounded-lg">
              {error}
            </p>
          )}

          {/* ✅ shipment result */}
          {shipment && (
            <div className="bg-white/10 border border-white/20 rounded-[16px] p-6 w-full max-w-lg text-white">
              <h3 className="text-[20px] font-semibold mb-4">
                Shipment Found ✅
              </h3>

              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-white/60 text-sm">Tracking ID</span>
                  <span className="font-semibold text-accent-color">
                    {shipment.shipmentCode}
                  </span>
                </div>

                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-white/60 text-sm">Status</span>
                  <div className="flex items-center gap-2 bg-[#3B82F61A] py-1 px-3 rounded-[12px]">
                    <div className="bg-[#3B82F6] w-2 h-2 rounded-full"></div>
                    <span className="text-[#3B82F6] font-medium text-sm">
                      {shipment.status}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-white/10 pb-3">
                  <span className="text-white/60 text-sm">From</span>
                  <div className="flex items-center gap-1 text-sm text-right max-w-xs">
                    <MapPin size={14} className="text-accent-color shrink-0" />
                    {shipment.pickupAddress}
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-white/10 pb-3">
                  <span className="text-white/60 text-sm">To</span>
                  <div className="flex items-center gap-1 text-sm text-right max-w-xs">
                    <MapPin size={14} className="text-accent-color shrink-0" />
                    {shipment.dropoffAddress}
                  </div>
                </div>

                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-white/60 text-sm">Recipient</span>
                  <span className="text-sm">{shipment.recipientName}</span>
                </div>

                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-white/60 text-sm">Vehicle</span>
                  <span className="text-sm capitalize">{shipment.vehicleType}</span>
                </div>

                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-white/60 text-sm">Pickup Date</span>
                  <span className="text-sm">
                    {new Date(shipment.pickupDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-white/60 text-sm">Price</span>
                  <span className="text-accent-color font-bold text-[18px]">
                    ₦{shipment.price?.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Easiest delivery services Section */}
      <div className="w-full max-w-360 mx-auto flex flex-col gap-5 md:gap-9.5 px-4 lg:px-10 pt-14.5 pb-30.75">
        <h2 className="heading-2 font-semibold text-center">
          Easiest delivery services
        </h2>
        <div className="relative w-full grid gap-3.25 grid-col-1 md:grid-cols-2 lg:grid-cols-3">
          <div className="bg-[#FFFFFF33] flex flex-col gap-4 py-13 lg:py-19.25 px-5 lg:px-13">
            <Image src={BigBox} alt="Box Icon" />
            <div className="flex flex-col gap-4">
              <h4 className="heading-2 font-medium">Ship Now</h4>
              <p className="text-white text-[20px] font-medium">
                Request pickup, Delivery or Express Drop-off
              </p>
            </div>
          </div>

          <div className="bg-[#FFFFFF33] flex flex-col gap-4 py-13 lg:py-19.25 px-5 lg:px-13">
            <Image src={GlobalShippingWhite} alt="Global Shipping Icon" />
            <div className="flex flex-col gap-4">
              <h4 className="heading-2 font-medium">Global Shipping</h4>
              <p className="text-white text-[20px] font-medium">
                Ship from the USA, UK, China, or Canada to nigeria
                and export to over 200 locations in the world
              </p>
            </div>
          </div>

          <div className="bg-[#FFFFFF33] flex flex-col gap-4 py-13 lg:py-19.25 px-5 lg:px-13">
            <Image src={NoteWhite} alt="Note Icon" />
            <div className="flex flex-col gap-4">
              <h4 className="heading-2 font-medium">Get a Quick Quote</h4>
              <p className="text-white text-[20px] font-medium">
                Calculate the cost estimate for local and international shipments
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrackShipment