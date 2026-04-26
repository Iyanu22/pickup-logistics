"use client"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useRouter } from "next/navigation"
import { InputField } from "../ui/InputField"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { registerUser } from "@/lib/api/auth"

// ✅ driver signup schema
const driverSignupSchema = z.object({
  fullName: z.string().min(2, "Name is too short"),
  email: z.string().email("Invalid email address"),
  phone: z.string()
    .min(1, "Phone number is required")
    .regex(/^\+[1-9][0-9]{6,14}$/, "Format: +2348130624057"),
  licenseNumber: z.string().min(1, "License number is required"),
  vehicleType: z.string().min(1, "Vehicle type is required"),
  vehiclePlateNumber: z.string().min(1, "Plate number is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
})

type DriverSignupData = z.infer<typeof driverSignupSchema>

export default function DriverSignupForm() {
  const router = useRouter()
  const [serverError, setServerError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const { register, handleSubmit, setError, formState: { errors } } = useForm<DriverSignupData>({
    resolver: zodResolver(driverSignupSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      licenseNumber: "",
      vehicleType: "",
      vehiclePlateNumber: "",
      password: "",
      confirmPassword: "",
    }
  })

  const onSubmit = async (data: DriverSignupData) => {
    setIsLoading(true)
    setServerError("")

    try {
      localStorage.setItem("pendingEmail", data.email)
      localStorage.setItem("pendingRole", "driver")
      localStorage.setItem("driverProfileData", JSON.stringify({
  licenseNumber: data.licenseNumber,
  vehicleType: data.vehicleType,
  vehiclePlateNumber: data.vehiclePlateNumber,
}))
console.log("Saved driver profile data:", localStorage.getItem("driverProfileData"))

      await registerUser({
        fullName: data.fullName,
        email: data.email,
        password: data.password,
        confirmPassword: data.confirmPassword,
        phoneNumber: data.phone,
        role: "driver",
      })
console.log("Before navigation - driverProfileData:", localStorage.getItem("driverProfileData"))
console.log("Before navigation - pendingRole:", localStorage.getItem("pendingRole"))

      router.push("/verify-otp")

    } catch (error) {
     const message = error instanceof Error ? error.message : "Something went wrong"
    
    // ✅ show error under specific field based on message
    if (message.toLowerCase().includes("email")) {
      setError("email", { message })
    } else if (message.toLowerCase().includes("phone")) {
      setError("phone", { message })
    } else if (message.toLowerCase().includes("name")) {
      setError("fullName", { message })
    } else if (message.toLowerCase().includes("license")) {
      setError("licenseNumber", { message })
    } else if (message.toLowerCase().includes("plate")) {
      setError("vehiclePlateNumber", { message })
    } else if (message.toLowerCase().includes("password")) {
      setError("password", { message })
    } else {
      // ✅ show general error at top for unknown errors
      setServerError(message)
    }

  } finally {
    setIsLoading(false)
  }
}

  return (
    <div className="w-full pb-20">

      {/* Back button */}
      <Link
        href="/signup"
        className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 mb-6"
      >
        <ArrowLeft size={16} />
        Back
      </Link>

      <h1 className="text-3xl font-bold text-gray-800 text-center">Driver Sign Up</h1>
      <p className="text-base text-gray-500 mt-1 text-center">
        Join our delivery network today.
      </p>

      {serverError && (
        <p className="text-red-500 text-sm text-center mt-4">{serverError}</p>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 mt-6">

        <InputField label="Full name" name="fullName" register={register} error={errors.fullName} />
        <InputField label="Email address" type="email" name="email" register={register} error={errors.email} />

        {/* Phone with hint */}
        <div className="flex flex-col gap-1">
          <InputField label="Phone number" type="tel" name="phone" register={register} error={errors.phone} />
          {!errors.phone && (
            <p className="text-xs text-gray-400">Format: +2348130624057 (include country code)</p>
          )}
        </div>

        <InputField label="License number" name="licenseNumber" register={register} error={errors.licenseNumber} />

        {/* Vehicle type dropdown */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Vehicle type</label>
          <select
            {...register("vehicleType")}
            className="border-2 border-black rounded-md px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-accent-color"
          >
            <option value="">Select vehicle type</option>
            <option value="bike">Bike</option>
            <option value="car">Car</option>
            <option value="van">Van</option>
            <option value="truck">Truck</option>
          </select>
          {errors.vehicleType && (
            <p className="text-red-500 text-xs">{errors.vehicleType.message}</p>
          )}
        </div>

        <InputField label="Vehicle plate number" name="vehiclePlateNumber" register={register} error={errors.vehiclePlateNumber} />
        <InputField label="Password" type="password" name="password" register={register} error={errors.password} />
        <InputField label="Confirm password" type="password" name="confirmPassword" register={register} error={errors.confirmPassword} />

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-accent-color text-white py-3 rounded-xl font-medium hover:bg-orange-600 transition disabled:opacity-50"
        >
          {isLoading ? "Creating account..." : "Create Account"}
        </button>

        <p className="text-center text-sm">
          Already have an account?{" "}
          <Link href="/login/driver" className="text-accent-color hover:underline">
            Log in here
          </Link>
        </p>

      </form>
    </div>
  )
}