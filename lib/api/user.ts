// lib/api/user.ts
import { BASE_URL, endpoints } from "./config"

const getHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
})

// Get current user profile
export async function getProfile() {
  const response = await fetch(`${BASE_URL}${endpoints.getProfile}`, {
    headers: getHeaders(),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to fetch profile")
  return result
}

// Update user profile
export async function updateProfile(data: {
  fullName?: string
  phoneNumber?: string
  companyName?: string
}) {
  const response = await fetch(`${BASE_URL}${endpoints.updateProfile}`, {
    method: "PATCH",
    headers: getHeaders(),
    body: JSON.stringify(data),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to update profile")
  return result
}

// Update password
export async function updatePassword(data: {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}) {
  const response = await fetch(`${BASE_URL}${endpoints.updatePassword}`, {
    method: "PATCH",
    headers: getHeaders(),
    body: JSON.stringify(data),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to update password")
  return result
}

// Logout
export async function logoutUser() {
  const response = await fetch(`${BASE_URL}${endpoints.logout}`, {
    method: "POST",
    headers: getHeaders(),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to logout")
  localStorage.removeItem("token")
  return result
}

// Delete account
export async function deleteAccount() {
  const response = await fetch(`${BASE_URL}${endpoints.deleteAccount}`, {
    method: "PATCH",
    headers: getHeaders(),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to delete account")
  return result
}