// ✅ app/(auth)/verify-otp/page.tsx
"use client"
import OtpInput from "@/components/auth/OtpInput"
import { useState } from "react"
import { verifyOtp, resendOtp } from "@/lib/api/auth"
import { useRouter } from "next/navigation"
import { BASE_URL } from "@/lib/api/config" 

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
    console.log("=== DEBUG ===")
  console.log("pendingEmail:", localStorage.getItem("pendingEmail"))
  console.log("pendingRole:", localStorage.getItem("pendingRole"))
  console.log("driverProfileData:", localStorage.getItem("driverProfileData"))
  console.log("=============")

  if (otp.length < 6) {
    setServerError("Please enter all 6 digits")
    return
  }
  setIsLoading(true)
  setServerError("")

  try {
    const otpResponse = await verifyOtp({ email, otp })
    console.log("OTP response:", otpResponse)

    // ✅ token is directly on otpResponse
    const token = otpResponse.token
    console.log("Token:", token)

    if (!token) {
      setServerError("Verification failed - no token received")
      return
    }

    // ✅ store token immediately
    localStorage.setItem("token", token)

    const role = localStorage.getItem("pendingRole") || "user"
    console.log("Role:", role)

    if (role === "driver") {
      const driverProfileData = localStorage.getItem("driverProfileData")
      console.log("Driver profile data:", driverProfileData)

      if (driverProfileData) {
        const profileData = JSON.parse(driverProfileData)

        const response = await fetch(`${BASE_URL}/api/v1/drivers`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,  // ✅ use token directly
          },
          body: JSON.stringify(profileData),
        })

        const result = await response.json()
        console.log("Driver profile result:", result)

        if (response.ok) {
          console.log("Driver profile created successfully ✅")
          localStorage.removeItem("driverProfileData")
        } else {
          console.log("Failed to create driver profile:", result.message)
        }
      }

      // ✅ always redirect to driver login
      localStorage.removeItem("pendingRole")
      localStorage.removeItem("pendingEmail")
      router.push("/login/driver")

    } else {
      localStorage.removeItem("pendingRole")
      localStorage.removeItem("pendingEmail")
      router.push("/login/user")
    }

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