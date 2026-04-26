// components/client/payment/PaymentForm.tsx
"use client"
import { useState } from "react"
import { loadStripe } from "@stripe/stripe-js"
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js"
import { initiatePayment, updatePaymentStatus, getPaymentByShipment } from "@/lib/api/payments"
import { Loader2 } from "lucide-react"


// ✅ stripe promise - outside component
const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
)

interface PaymentFormProps {
  shipmentId: string
  amount: number
  onSuccess: () => void
  onError: (error: string) => void
}

// ✅ Inner form component
const CheckoutForm = ({ shipmentId, amount, onSuccess, onError }: PaymentFormProps) => {
  const stripe = useStripe()
  const elements = useElements()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  if (!stripe || !elements) return
  setIsLoading(true)

  try {
    let clientSecret = ""
    let paymentId = ""

    try {
      // ✅ Try to initiate new payment
      const paymentData = await initiatePayment(shipmentId, {
        amount: amount,
        currency: "NGN",
        method: "card",
      })

      console.log("Full payment data:", JSON.stringify(paymentData, null, 2))

      clientSecret = paymentData.data?.clientSecret ||
                     paymentData.data?.client_secret ||
                     paymentData.data?.payment?.clientSecret ||
                     paymentData.data?.payment?.client_secret || ""

      paymentId = paymentData.data?.paymentId ||
                  paymentData.data?.payment?._id ||
                  paymentData.data?._id || ""

    } catch (initError) {
      // ✅ if payment already exists get existing one
      if (initError instanceof Error && initError.message.includes("already exists")) {
        console.log("Payment exists - fetching existing payment...")

        const existingPayment = await getPaymentByShipment(shipmentId)
        console.log("Existing payment:", JSON.stringify(existingPayment, null, 2))

        clientSecret = existingPayment.data?.clientSecret ||
                       existingPayment.data?.client_secret ||
                       existingPayment.data?.payment?.clientSecret ||
                       existingPayment.data?.payment?.client_secret || ""

        paymentId = existingPayment.data?.paymentId ||
                    existingPayment.data?.payment?._id ||
                    existingPayment.data?._id || ""
      } else {
        throw initError
      }
    }

    console.log("clientSecret:", clientSecret)
    console.log("paymentId:", paymentId)

    if (!clientSecret) {
      throw new Error("No client secret received")
    }

    // ✅ Confirm payment with Stripe
    const cardElement = elements.getElement(CardElement)
    if (!cardElement) throw new Error("Card element not found")

    const { error, paymentIntent } = await stripe.confirmCardPayment(
      clientSecret,
      {
        payment_method: {
          card: cardElement,
        },
      }
    )

    if (error) throw new Error(error.message || "Payment failed")

    if (paymentIntent?.status === "succeeded") {
      await updatePaymentStatus(paymentId, {
        status: "completed",
        stripePaymentIntentId: paymentIntent.id,
      })
      onSuccess()
    }

  } catch (error) {
    onError(error instanceof Error ? error.message : "Payment failed")
  } finally {
    setIsLoading(false)
  }
}
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Card Element */}
      <div className="border-2 border-white/20 rounded-xl p-4 bg-white/5">
        <CardElement
          options={{
            style: {
              base: {
                fontSize: "16px",
                color: "#ffffff",
                "::placeholder": { color: "#ffffff80" },
              },
              invalid: { color: "#ef4444" },
            },
          }}
        />
      </div>

      {/* Amount */}
      <div className="flex justify-between items-center text-white">
        <p className="text-white/60">Total Amount</p>
        <p className="text-accent-color font-bold text-[20px]">
          ₦{amount.toLocaleString()}
        </p>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={!stripe || isLoading}
        className="w-full bg-accent-color text-white py-3 rounded-xl font-medium hover:bg-orange-600 transition disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Processing...
          </>
        ) : (
          `Pay ${amount.toLocaleString()}`
        )}
      </button>
    </form>
  )
}

// ✅ Outer wrapper with Stripe Elements
export default function PaymentForm(props: PaymentFormProps) {
  return (
    <Elements 
      stripe={stripePromise}
      options={{ locale: "en" }}
    >
      <CheckoutForm {...props} />
    </Elements>
  )
}