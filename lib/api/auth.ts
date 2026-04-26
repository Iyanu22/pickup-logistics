// lib/api/auth.ts
import { BASE_URL } from "./config"

// ✅ Register a new user
export async function registerUser(data: {
  fullName: string
  email: string
  password: string
  confirmPassword: string
  companyName?: string
  companyAddress?: {
    street: string
    city: string
    state: string
    country: string
  }
  phoneNumber: string
  phoneNumber2?: string
  role: string
}) {
  const response = await fetch(`${BASE_URL}/api/v1/users/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  const result = await response.json()
  console.log("Register response:", result)
  if (!response.ok) throw new Error(result.message || "Registration failed")
  return result
}

// ✅ Login user
export async function loginUser(data: {
  email: string
  password: string
}) {
  const response = await fetch(`${BASE_URL}/api/v1/users/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  const result = await response.json()
  console.log("Login response:", result)
  if (!response.ok) {
    // ✅ throw with API message
    throw new Error(result.message || result.error || "Invalid email or password")
  }

  return result
}

// ✅ Verify OTP
export async function verifyOtp(data: {
  email: string
  otp: string
}) {
  const response = await fetch(`${BASE_URL}/api/v1/users/auth/verifyOtp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  const result = await response.json()
  console.log("Verify OTP response:", result)
  if (!response.ok) throw new Error(result.message || "OTP verification failed")
  return result
}

// ✅ Resend OTP
export async function resendOtp(data: { email: string }) {
  const response = await fetch(`${BASE_URL}/api/v1/users/auth/resendOtp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  const result = await response.json()
  console.log("Resend OTP response:", result)
  if (!response.ok) throw new Error(result.message || "Failed to resend OTP")
  return result
}

// ✅ Forgot password
export async function forgotPassword(data: { email: string }) {
  const response = await fetch(`${BASE_URL}/api/v1/users/auth/forgotPassword`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  const result = await response.json()
  console.log("Forgot password response:", result)
  if (!response.ok) throw new Error(result.message || "Failed to send reset email")
  return result
}

// ✅ Reset password
export async function resetPassword(token: string, data: {
  password: string
  confirmPassword: string
}) {
  const response = await fetch(`${BASE_URL}/api/v1/users/auth/resetPassword/${token}`, {
    method: "PATCH",   // ✅ PATCH not POST
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  const result = await response.json()
  console.log("Reset password response:", result)
  if (!response.ok) throw new Error(result.message || "Failed to reset password")
  return result
}