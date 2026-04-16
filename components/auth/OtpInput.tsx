"use client"
import { useRef, useState } from "react"

export default function OtpInput({ onComplete }: { onComplete: (otp: string) => void }) {
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""])
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  const handleChange = (index: number, value: string) => {
    // only allow numbers
    if (!/^[0-9]$/.test(value) && value !== "") return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // auto focus next input when a digit is entered
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }

    // call onComplete when all 6 digits are filled
    if (newOtp.every(d => d !== "")) {
      onComplete(newOtp.join(""))
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    // go back to previous input on backspace
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    // handle pasting full OTP code
    const pastedData = e.clipboardData.getData("text").slice(0, 6)
    if (!/^[0-9]+$/.test(pastedData)) return

    const newOtp = pastedData.split("")
    setOtp(newOtp)
    inputRefs.current[5]?.focus()
    if (newOtp.length === 6) onComplete(pastedData)
  }

  return (
    <div className="flex gap-3 justify-center">
      {otp.map((digit, index) => (
        <input
          key={index}
          ref={el => { inputRefs.current[index] = el }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={e => handleChange(index, e.target.value)}
          onKeyDown={e => handleKeyDown(index, e)}
          onPaste={handlePaste}
          className="w-12 h-12 text-center text-lg font-semibold border-2 border-black rounded-md focus:outline-none focus:ring-2 focus:ring-accent-color"
        />
      ))}
    </div>
  )
}