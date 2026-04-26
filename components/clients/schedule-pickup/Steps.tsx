"use client"
import { z } from 'zod'
import { Fragment, useState } from "react"
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { MoveLeft, Loader2 } from "lucide-react"
import { useRouter } from 'next/navigation'
import { createPickup } from '@/lib/api/shipments'  // ✅ import

import StepOne from "./StepOne"
import StepTwo from "./StepTwo"
import { Button } from '@/components/ui/button'
import Review from './Review'
import Checkout from './Checkout'

const stepOneSchema = z.object({
  pickupAddress: z.string().min(5, 'Enter a valid pickup address'),
  dropoffAddress: z.string().min(5, 'Enter a valid drop-off address'),
  recipientName: z.string().min(2, 'Enter recipient name'),
  phone: z.string().regex(/^\+?[0-9]{7,15}$/, 'Enter a valid phone number'),
  date: z.string().min(1, 'Select a pickup date'),
  timeWindow: z.string().min(1, 'Select a time window'),
})

const stepTwoSchema = z.object({
  packageType: z.string().min(2, 'Enter a valid package type'),
  weight: z.number().positive('Enter a valid weight'),
  quantity: z.number().positive('Enter a valid quantity'),
  specialInstructions: z.string(),
  estimatedPrice: z.string().min(1, 'Enter a valid price'),
})

const fullSchema = stepOneSchema.extend(stepTwoSchema.shape)
export type ShipmentFormData = z.infer<typeof fullSchema>

const stepSchemas = [stepOneSchema, stepTwoSchema]
const STEPS = ['Pick up details', 'Package Details', 'Review & Confirm']

const Steps = ({ vehicleType = "bike" }: { vehicleType?: string }) => {
const router = useRouter()
  const [step, setStep] = useState(0)
  const [isLoading, setIsLoading] = useState(false)  // ✅ loading state
  const [isSubmitted, setIsSubmitted] = useState(false) 
  const [serverError, setServerError] = useState("")  // ✅ error state

  const form = useForm<ShipmentFormData>({
    resolver: zodResolver(fullSchema),
    mode: 'onTouched',
    defaultValues: {
      pickupAddress: '', dropoffAddress: '', recipientName: '', phone: '',
      date: '', packageType: '', weight: 0, quantity: 0, specialInstructions: '',
      estimatedPrice: '',
    },
  })

  const next = async () => {
    const fields = Object.keys(stepSchemas[step].shape) as (keyof ShipmentFormData)[]
    const valid = await form.trigger(fields)
    if (valid) setStep(s => s + 1)
  }

  const onSubmit = async (data: ShipmentFormData) => {
    if (isSubmitted) return
    setIsLoading(true)
    setServerError("")

    try {
      // ✅ call API with form data
      const response = await createPickup({
        pickupAddress: data.pickupAddress,
        dropoffAddress: data.dropoffAddress,
        recipientName: data.recipientName,
        phone: data.phone,
        date: data.date,
        timeWindow: data.timeWindow,
        packageType: data.packageType,
        weight: data.weight,
        quantity: data.quantity,
        specialInstructions: data.specialInstructions,
        vehicleType: vehicleType,  // ✅ pass selected vehicle type
      })

      console.log("Pickup created:", response)

    //   setStep(STEPS.length)  // ✅ go to checkout/success page
    // ✅ get shipment ID from response
    const shipmentId = response.data?.shipment?._id
    const shipmentPrice = response.data?.shipment?.price

    console.log("Shipment ID:", shipmentId)
    console.log("Shipment Price:", shipmentPrice)

    if (!shipmentId) throw new Error("No shipment ID received")

    // ✅ store price for payment page
    localStorage.setItem("shipmentPrice", shipmentPrice?.toString() || "0")

    setIsSubmitted(true)
    // ✅ redirect to payment page instead of checkout step
    router.push(`/payment/${shipmentId}`)

    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to create pickup"
        if (message.includes("active pickup")) {
      setServerError("You already have an active pickup. Please wait for it to be completed before creating a new one.")
    } else {
      setServerError(message)
    }
  } finally {
    setIsLoading(false)
  }
  }

  const backButton = () => {
    if (step > 0) setStep(s => s - 1)
  }

  return (
    <div>
      <div>
        <div
          onClick={backButton}
          className="flex flex-row items-center gap-4 max-w-250 mx-auto mb-10 lg:mb-20 cursor-pointer"
        >
          <MoveLeft size={30} className="text-white" />
          {STEPS.map((label, i) => (
            <p key={i} className="text-white text-[26px] font-semibold">
              {step === i && label}
            </p>
          ))}
        </div>

        <div className="flex items-center gap-0 mb-8 max-w-2xl mx-auto">
          {STEPS.map((label, i) => (
            <Fragment key={i}>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[18px] font-medium
                ${i < step ? 'bg-accent-color text-white' : i === step ? 'bg-white text-black' : 'bg-white/10 text-white/40'}`}>
                {i < step ? '✓' : i + 1}
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-1.5 ${i < step ? 'bg-accent-color' : 'bg-white/15'}`} />
              )}
            </Fragment>
          ))}
        </div>
      </div>

      {/* ✅ show server error */}
      {serverError && (
        <p className="text-red-500 text-sm text-center mb-4 max-w-2xl mx-auto">
          {serverError}
        </p>
      )}

      <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-2xl mx-auto space-y-4">
        {step === 0 && <StepOne form={form} />}
        {step === 1 && <StepTwo form={form} />}
        {step === 2 && <Review form={form} />}
        {step === STEPS.length && <Checkout />}

        {step < STEPS.length && (
          <div className="space-y-2 pt-2">
            {step < STEPS.length - 1 ? (
              <Button type="button" onClick={next} className="w-full bg-accent-color py-7">
                Continue
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={isLoading || isSubmitted}
                className="w-full bg-accent-color py-7 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Creating Pickup...
                  </>
                ) : (
                  "Proceed to Payment"
                )}
              </Button>
            )}
          </div>
        )}
      </form>
    </div>
  )
}

export default Steps