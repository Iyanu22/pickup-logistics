"use client"
import Link from "next/link"
import { InputField } from "@/components/ui/InputField"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { resetPassword } from "@/lib/api/auth"
import { useRouter, useParams } from "next/navigation"
import { useState } from "react"

// ✅ separate schema - only password and confirmPassword needed
const resetSchema = z.object({
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
})

type ResetFormData = z.infer<typeof resetSchema>

export default function ResetPassword() {
  const router = useRouter()
  const params = useParams()          // ✅ gets token from URL
  const [serverError, setServerError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<ResetFormData>({
    resolver: zodResolver(resetSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  })

  const onSubmit = async (data: ResetFormData) => {
    setIsLoading(true)
    setServerError("")

    try {
      const token = params.token as string  // ✅ gets token from URL
      await resetPassword(token, {
        password: data.password,
        confirmPassword: data.confirmPassword,
      })
      router.push("/login")  // ✅ redirect to login on success

    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Something went wrong")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-md mx-auto mt-10 px-4 pb-20">
        <h1 className="text-3xl font-bold text-gray-800 text-center">Reset Password</h1>
        <p className="text-base text-gray-500 mt-1 text-center">
          Enter your new password
        </p>

        {/* ✅ show server error */}
        {serverError && (
          <p className="text-red-500 text-sm text-center mt-4">{serverError}</p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 mt-6">
          <InputField
            label="Enter password"
            type="password"
            name="password"
            register={register}
            error={errors.password}
          />
          <InputField
            label="Confirm password"
            type="password"
            name="confirmPassword"
            register={register}
            error={errors.confirmPassword}
          />

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-accent-color text-white py-2 rounded-md font-medium hover:bg-orange-600 transition disabled:opacity-50 cursor-pointer"
          >
            {isLoading ? "Resetting..." : "Confirm"}
          </button>

          <Link
            href="/login"
            className="underline block text-center mt-2 font-medium text-md"
          >
            BACK TO LOGIN
          </Link>
        </form>
      </div>
    </div>
  )
}