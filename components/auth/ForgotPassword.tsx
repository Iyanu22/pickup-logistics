"use client"
import Link from "next/link"
import { InputField } from "../ui/InputField"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { forgotPassword } from "@/lib/api/auth"
import { useRouter } from "next/navigation"
import { useState } from "react"

// ✅ separate schema for forgot password - only needs email
const forgotSchema = z.object({
  email: z.string().email("Invalid email address"),
})

type ForgotFormData = z.infer<typeof forgotSchema>

export default function ForgotPassword() {
  const router = useRouter()
  const [serverError, setServerError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<ForgotFormData>({
    resolver: zodResolver(forgotSchema)
  })

  const onSubmit = async (data: ForgotFormData) => {
    setIsLoading(true)
    setServerError("")

    try {
      await forgotPassword({ email: data.email })
      router.push("/check-mail")  // ✅ redirect after success

    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Something went wrong")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 px-4 pb-20">
      <h1 className="text-3xl font-bold text-gray-800">Forgot Password?</h1>
      <p className="text-xs mb-3">We&apos;ll send you an Email to reset your password</p>

      {/* ✅ show server error */}
      {serverError && (
        <p className="text-red-500 text-sm mt-2">{serverError}</p>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 mt-6">
        <InputField
          label="Email address"
          type="email"
          name="email"
          register={register}
          error={errors.email}
        />

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-accent-color text-white py-2 rounded-md font-medium hover:bg-orange-600 transition mt-6 disabled:opacity-50 cursor-pointer"
        >
          {isLoading ? "Sending..." : "Reset Password"}
        </button>

        <Link
          href="/login"
          className="underline block text-center mt-2 font-medium text-md"
        >
          BACK TO LOGIN
        </Link>
      </form>
    </div>
  )
}