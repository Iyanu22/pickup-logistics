// app/verify-otp/page.tsx
"use client"
import OtpInput from "@/components/auth/OtpInput"

export default function OTPPage() {
  const handleComplete = (otp: string) => {
    console.log("OTP entered:", otp)
    // API call to verify OTP goes here
  }

  return (
    <><div className="max-w-md mx-auto mt-10 px-4 text-center">
          <h1 className="text-3xl font-bold text-gray-800">Enter OTP sent to</h1>
          <p className="text-base text-gray-500 mt-1">
              harbeolar32@gmail.com
          </p>
          <div className="mt-8">
              <OtpInput onComplete={handleComplete} />
          </div>
          {/* <div className="grid grid-cols-2 gap-4"></div> */}
     <button className="w-full bg-accent-color text-white-color py-1 mt-6 mb-3 rounded font-medium hover:bg-orange-600 transition">
              Submit
          </button>
          <p className="text-xs">Didn&apos;t receive any OTP? <span className="text-accent-color">Resend OTP</span></p>
           </div>
          </>
    
  )
}