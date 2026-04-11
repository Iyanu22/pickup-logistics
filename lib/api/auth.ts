// lib/api/auth.ts
import { BASE_URL, endpoints } from "./config"

// Register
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
  const response = await fetch(`${BASE_URL}${endpoints.register}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  const result = await response.json()
  console.log("Register response:", result) 
  if (!response.ok) throw new Error(result.message || "Registration failed")
  return result
}

// Login
export async function loginUser(data: {
  email: string
  password: string
}) {
  const response = await fetch(`${BASE_URL}${endpoints.login}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Login failed")
  return result
}

// Verify OTP
export async function verifyOtp(data: {
  email: string
  otp: string
}) {
  const response = await fetch(`${BASE_URL}${endpoints.verifyOtp}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "OTP verification failed")
  return result
}

// Resend OTP
export async function resendOtp(data: { email: string }) {
  const response = await fetch(`${BASE_URL}${endpoints.resendOtp}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to resend OTP")
  return result
}

// Forgot Password
export async function forgotPassword(data: { email: string }) {
  const response = await fetch(`${BASE_URL}${endpoints.forgotPassword}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to send reset email")
  return result
}

// Reset Password
export async function resetPassword(token: string, data: {
  password: string
  confirmPassword: string
}) {
  const response = await fetch(`${BASE_URL}${endpoints.resetPassword(token)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to reset password")
  return result
}
