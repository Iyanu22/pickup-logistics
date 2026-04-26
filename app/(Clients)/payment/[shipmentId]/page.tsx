"use client"
import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import PaymentForm from "@/components/clients/payment/PaymentForm"
import { CheckCircle } from "lucide-react"

export default function PaymentPage() {
  const params = useParams()
  const router = useRouter()
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  const [paymentError, setPaymentError] = useState("")

  // ✅ initialize directly - no useEffect needed
  const [amount] = useState(() => {
    if (typeof window !== "undefined") {
      return parseInt(localStorage.getItem("shipmentPrice") || "0")
    }
    return 0
  })

  const handleSuccess = () => {
    console.log("Payment successful!")
    setPaymentSuccess(true)
    localStorage.removeItem("shipmentPrice")
    setTimeout(() => router.push("/dashboard"), 3000)
  }

  const handleError = (error: string) => {
    setPaymentError(error)
  }

  if (paymentSuccess) {
    return (
      <div className="bg-primary min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-6 text-center p-10">
          <CheckCircle size={64} className="text-green-500" />
          <h2 className="text-white text-[28px] font-semibold">
            Payment Successful!
          </h2>
          <p className="text-white/60">
            Redirecting to dashboard...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-primary min-h-screen px-4 py-10">
      <div className="max-w-md mx-auto">
        <h1 className="text-white text-[28px] font-semibold text-center mb-8">
          Complete Payment
        </h1>

        {paymentError && (
          <p className="text-red-500 text-sm text-center mb-4 p-3 bg-red-500/10 rounded-xl">
            {paymentError}
          </p>
        )}

        {amount > 0 ? (
          <PaymentForm
            shipmentId={params.shipmentId as string}
            amount={amount}
            onSuccess={handleSuccess}
            onError={handleError}
          />
        ) : (
          <p className="text-white text-center">Loading payment details...</p>
        )}
      </div>
    </div>
  )
}