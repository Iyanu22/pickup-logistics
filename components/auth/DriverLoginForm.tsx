// components/auth/DriverLoginForm.tsx
"use client"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { loginUser } from "@/lib/api/auth"
import { useRouter } from "next/navigation"
import { InputField } from "../ui/InputField"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { BASE_URL } from "@/lib/api/config"  // ✅ add this

const driverLoginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
})

type DriverLoginData = z.infer<typeof driverLoginSchema>

export default function DriverLoginForm() {
  const router = useRouter()
  const [serverError, setServerError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const { register, handleSubmit, setError, formState: { errors } } = useForm<DriverLoginData>({
    resolver: zodResolver(driverLoginSchema)
  })

  const onSubmit = async (data: DriverLoginData) => {
  setIsLoading(true)
  setServerError("")

  try {
    const response = await loginUser(data)
    const token = response.token || response.data?.token

    if (!token) {
      setServerError("Login failed - no token received")
      return
    }

    localStorage.setItem("token", token)

    // ✅ store user data
    const user = response.data?.user
    if (user) {
      localStorage.setItem("userId", user._id || user.id)
      localStorage.setItem("user", JSON.stringify(user))
    }

    // ✅ check driver profile
    const profileResponse = await fetch(`${BASE_URL}/api/v1/drivers/me`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      }
    })

    console.log("Profile status:", profileResponse.status)
    const profileResult = await profileResponse.json()
    console.log("Profile result:", profileResult)

    if (profileResponse.status === 403) {
      setServerError("You don't have a driver account. Redirecting to signup...")
      setTimeout(() => router.push("/signup/driver"), 2000)
      return
    }

    if (profileResponse.ok) {
      // ✅ store driver profile data
      localStorage.setItem("driverProfile", JSON.stringify(profileResult.data))
      router.push("/driver")
      return
    }

    setServerError("Something went wrong. Please try again.")

  } catch (error) {
    if (error instanceof Error) {
      setServerError(error.message)
    } else {
      setServerError("Invalid email or password")
    }
  } finally {
    setIsLoading(false)
  }
}
  return (
    <div className="w-full">
        <Link 
  href="/login" 
  className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 mb-6"
>
  <ArrowLeft size={16} />
  Back
</Link>
      <h1 className="text-3xl font-bold text-gray-800 text-center">Driver Login</h1>
      <p className="text-base text-gray-500 mt-1 text-center">
        Welcome back! Manage your deliveries.
      </p>

      {serverError && (
        <p className="text-red-500 text-sm text-center mt-4">{serverError}</p>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 mt-6">
        <InputField
          label="Email address"
          type="email"
          name="email"
          register={register}
          error={errors.email}
        />
        <InputField
          label="Password"
          type="password"
          name="password"
          register={register}
          error={errors.password}
        />

        <div className="flex justify-end">
          <Link href="/forgot-password" className="text-xs text-accent-color hover:underline">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-accent-color text-white py-3 rounded-xl font-medium hover:bg-orange-600 transition disabled:opacity-50"
        >
          {isLoading ? "Logging in..." : "Log In"}
        </button>

        <p className="text-center text-sm">
          Don&apos;t have an account?{" "}
          <Link href="/signup/driver" className="text-accent-color hover:underline">
            Sign up as driver
          </Link>
        </p>

        <p className="text-center text-sm">
          <Link href="/login" className="text-gray-500 hover:underline">
            ← Back to role selection
          </Link>
        </p>
      </form>
    </div>
  )
}