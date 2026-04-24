// lib/api/admin.ts
import { BASE_URL, endpoints } from "./config"

const getHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
})

// Admin register
export async function adminRegister(data: {
  fullName: string
  email: string
  password: string
}) {
  const response = await fetch(`${BASE_URL}${endpoints.adminRegister}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to register admin")
  return result
}

// Admin login
export async function adminLogin(data: {
  email: string
  password: string
}) {
  const response = await fetch(`${BASE_URL}${endpoints.adminLogin}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Admin login failed")
  return result
}

// Get all shipments
export async function adminGetShipments() {
  const response = await fetch(`${BASE_URL}${endpoints.adminGetShipments}`, {
    headers: getHeaders(),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to fetch shipments")
  return result
}

// Get single shipment
export async function adminGetShipment(shipmentId: string) {
  const response = await fetch(`${BASE_URL}${endpoints.adminGetShipment(shipmentId)}`, {
    headers: getHeaders(),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to fetch shipment")
  return result
}