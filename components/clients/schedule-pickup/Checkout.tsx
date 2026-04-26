// components/client/schedule-pickup/Checkout.tsx
"use client"
import { useRouter } from "next/navigation"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

const Checkout = () => {
  const router = useRouter()

  return (
    <div className="flex flex-col items-center justify-center gap-6 py-20 text-center">
      <CheckCircle size={64} className="text-accent-color" />
      <h2 className="text-white text-[28px] font-semibold">
        Pickup Scheduled Successfully!
      </h2>
      <p className="text-white/60 text-[18px] max-w-md">
        Your pickup has been confirmed. You will receive a notification when a driver is assigned.
      </p>
      <Button
        onClick={() => router.push("/dashboard")}
        className="bg-accent-color py-5 px-10 text-[18px]"
      >
        Back to Dashboard
      </Button>
    </div>
  )
}

export default Checkout