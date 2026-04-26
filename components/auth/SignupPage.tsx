"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { InputField } from "@/components/ui/InputField";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema, SignupFormData } from "@/lib/validations/signup";
import Button from "../ui/AuthButton";
import { registerUser } from "@/lib/api/auth"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"

type Role = "individual" | "ecommerce" | "smedan";

export default function SignupPage() {
  const router = useRouter()
  const [serverError, setServerError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [role, setRole] = useState<Role>("ecommerce");

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      homeAddress: "",
      zipCode: "",
      terms: false,
      password: "",
      confirmPassword: "",
      country: "",
    },
  });

  const onSubmit = async (data: SignupFormData) => {
    setIsLoading(true)
    setServerError("")

    try {
      console.log("Sending data:", data)
      localStorage.setItem("pendingEmail", data.email)
      localStorage.setItem("pendingRole", "user")

      const response = await registerUser({
        fullName: data.fullName,
        email: data.email,
        password: data.password,
        confirmPassword: data.confirmPassword,
        phoneNumber: data.phone,
        role: "customer",
      })
      console.log("API response:", response)
      router.push("/verify-otp")

    } catch (error) {
       const message = error instanceof Error ? error.message : "Something went wrong"

    if (message.toLowerCase().includes("email")) {
      setError("email", { message })
    } else if (message.toLowerCase().includes("phone")) {
      setError("phone", { message })
    } else if (message.toLowerCase().includes("name")) {
      setError("fullName", { message })
    } else if (message.toLowerCase().includes("password")) {
      setError("password", { message })
    } else {
      setServerError(message)
    }
  } finally {
    setIsLoading(false)
  }
}

  return (
    <div className="bg-white">
      <Link 
  href="/signup" 
  className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 mb-6"
>
  <ArrowLeft size={16} />
  Back
</Link>
      <div className="w-full pb-20">
        <h1 className="text-3xl font-bold text-gray-800 text-center">Create Account</h1>
        <p className="text-base text-gray-500 mt-1 text-center">
          Start managing your shipments more efficiently today.
        </p>

        {/* Role Selector */}
        <div className="flex gap-6 mt-4 justify-center">
          {(["individual", "ecommerce", "smedan"] as Role[]).map((r) => (
            <label
              key={r}
              className="flex items-center gap-2 cursor-pointer capitalize text-sm"
            >
              <input
                type="radio"
                name="role"
                value={r}
                checked={role === r}
                onChange={() => setRole(r)}
                className="accent-orange-500"
              />
              {r === "ecommerce"
                ? "E-commerce"
                : r.charAt(0).toUpperCase() + r.slice(1)}
            </label>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 mt-6">
          
          {/* Server error */}
          {serverError && (
            <p className="text-red-500 text-sm text-center mb-4">{serverError}</p>
          )}

          <InputField label="Full name" name="fullName" register={register} error={errors.fullName} />
          <InputField label="Email address" type="email" name="email" register={register} error={errors.email} />

          {/* ✅ Phone with hint text - no stray closing div */}
          <div className="flex flex-col gap-1">
            <InputField
              label="Phone number"
              type="tel"
              name="phone"
              register={register}
              error={errors.phone}
            />
            {!errors.phone && (
              <p className="text-xs text-gray-400">
                Format: +23480000000 (include country code)
              </p>
            )}
          </div>

          <InputField label="Home Address" name="homeAddress" register={register} error={errors.homeAddress} />
          <InputField label="Zip or postal code" name="zipCode" register={register} error={errors.zipCode} />

          {/* Country Dropdown */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">
              Select your country
            </label>
            <select
              {...register("country")}
              className="border-2 border-black rounded-md px-3 py-2 pr-8 text-sm w-full focus:outline-none focus:ring-2 focus:ring-accent-color"
            >
              <option value="">Select your country</option>
              <option value="ng">Nigeria</option>
              <option value="us">United States</option>
              <option value="uk">United Kingdom</option>
            </select>
            {errors.country && (
              <p className="text-red-500 text-xs">{errors.country.message}</p>
            )}
          </div>

          <InputField label="Enter password" type="password" name="password" register={register} error={errors.password} />
          <InputField label="Confirm password" type="password" name="confirmPassword" register={register} error={errors.confirmPassword} />

          {/* Terms */}
          <div className="flex flex-col gap-1">
            <label className="flex items-center gap-2 text-xs text-gray-500">
              <input
                type="checkbox"
                {...register("terms")}
                className="accent-orange-500"
              />
              I agree to the{" "}
              <a href="#" className="text-accent-color underline">Terms of Service</a>
              {" "}and{" "}
              <a href="#" className="text-accent-color underline">Privacy Policy</a>
            </label>
            {errors.terms && (
              <p className="text-red-500 text-xs">{errors.terms.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <Button
            label="Create Account"
            type="submit"
            variant="primary"
            fullWidth
            isLoading={isLoading}
            loadingText="Creating account..."
          />

          {/* Divider */}
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <hr className="flex-1 border-accent-color" /> OR CONTINUE WITH
            <hr className="flex-1 border-accent-color" />
          </div>

          {/* Google button */}
          <button className="w-full border-2 border-accent-color rounded-md py-1.5 flex items-center justify-center gap-2 text-sm hover:bg-gray-50">
            <Image
              src="https://www.google.com/favicon.ico"
              width={16}
              height={16}
              alt="google-icon"
            />
            Google
          </button>

          {/* Login link */}
          <p className="text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="text-accent-color">
              log in here
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
}