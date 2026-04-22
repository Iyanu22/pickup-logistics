"use clients";

import { z } from 'zod'
import { Fragment, useState } from "react";
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { MoveLeft } from "lucide-react";

import StepOne from "./StepOne";
import StepTwo from "./StepTwo";
import StepThree from "./Review";
import { Button } from '@/components/ui/button';
import Review from './Review';
import Checkout from './Checkout';

// Schemas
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
    weight:  z.number().positive('Enter a valid weight'),
    quantity:  z.number().positive('Enter a valid weight'),
    specialInstructions: z.string(),
    estimatedPrice: z.string().min(1, 'Enter a valid price'),
})


const fullSchema = stepOneSchema.extend(stepTwoSchema.shape)
export type ShipmentFormData = z.infer<typeof fullSchema>

const stepSchemas = [stepOneSchema, stepTwoSchema]


const STEPS = ['Pick up details', 'Package Details', 'Review & Confirm'];

const Steps = () => {
  const [step, setStep] = useState(0);

    const form = useForm<ShipmentFormData>({
        resolver: zodResolver(fullSchema),
        mode: 'onTouched',
        defaultValues: {
            pickupAddress: '', dropoffAddress: '', recipientName: '', phone: '', 
            date: '', packageType: '', weight: 0, quantity: 0, specialInstructions: '',
            estimatedPrice: '',
        },
    });

    const next = async () => {
        const fields = Object.keys(stepSchemas[step].shape) as (keyof FormData)[]
        const valid = await form.trigger(fields as any)
        if (valid) setStep(s => s + 1)
    }

    const onSubmit = (data: ShipmentFormData) => {
        try {
            console.log('Submitted:', data)
            setStep(STEPS.length)
        } catch (error) {
            console.log('Error: ', error)
        }
    }

  const backButton = () => {
    if (step < STEPS.length && step > 0){
        setStep(s => s - 1)
    } else{
        
    }
  }

  return (
    <div>
        <div>
            <div 
                onClick={backButton}
                className="flex flex-row items-center gap-4 max-w-250 mx-auto mb-10 lg:mb-20 "
            >
                <MoveLeft size={30} className="text-white"/>
                {STEPS.map((label, i) => (
                    <p 
                        key={i}
                        className="text-white text-[26px] font-semibold"
                    >
                        {step == i && label}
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
                    <Button type="submit" className="w-full bg-accent-color py-7">
                        Confirm Pickup
                    </Button>
                )}
                </div>
            )}
        </form>

    </div>
  )
}

export default Steps