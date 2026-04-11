// ✅ app/(auth)/verify-otp/page.tsx
"use client"
import OtpInput from "@/components/auth/OtpInput"
import { useState } from "react"
import { verifyOtp, resendOtp } from "@/lib/api/auth"
import { useRouter } from "next/navigation"

export default function OTPPage() {
  const router = useRouter()
  const [serverError, setServerError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [resendMessage, setResendMessage] = useState("")
  const [otp, setOtp] = useState("")

  // ✅ get email here not in OtpInput
  const [email] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("pendingEmail") || "your email"
    }
    return "your email"
  })

  const handleComplete = (otpValue: string) => {
    setOtp(otpValue)
  }

  const handleSubmit = async () => {
    if (otp.length < 6) {
      setServerError("Please enter all 6 digits")
      return
    }
    setIsLoading(true)
    setServerError("")
    try {
      await verifyOtp({ email, otp })
      router.push("/login")
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Invalid OTP")
    } finally {
      setIsLoading(false)
    }
  }

  const handleResend = async () => {
    try {
      await resendOtp({ email })
      setResendMessage("OTP resent successfully!")
      setTimeout(() => setResendMessage(""), 3000)
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Failed to resend OTP")
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 px-4 text-center">
      <h1 className="text-3xl font-bold text-gray-800">Enter OTP sent to</h1>
      
      {/* ✅ now email is used here */}
      <p className="text-base text-gray-500 mt-1">{email}</p>

      {serverError && (
        <p className="text-red-500 text-sm mt-4">{serverError}</p>
      )}
      {resendMessage && (
        <p className="text-green-500 text-sm mt-4">{resendMessage}</p>
      )}

      <div className="mt-8">
        <OtpInput onComplete={handleComplete} />
      </div>

      <button
        onClick={handleSubmit}
        disabled={isLoading}
        className="w-full bg-accent-color text-white py-2 mt-6 mb-3 rounded font-medium hover:bg-orange-600 transition disabled:opacity-50"
      >
        {isLoading ? "Verifying..." : "Submit"}
      </button>

      <p className="text-xs">
        Didn&apos;t receive any OTP?{" "}
        <span
          onClick={handleResend}
          className="text-accent-ERROR-color cursor-pointer hover:underline"
        >
          Resend OTP
        </span>
      </p>
    </div>
  )
}