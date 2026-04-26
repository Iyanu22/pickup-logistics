// lib/api/shipments.ts
import { BASE_URL } from "./config"

const getHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
})

// ✅ Estimate pickup price
export async function estimatePickup(data: {
  pickupAddress: string
  dropoffAddress: string
  weight: number
  vehicleType: string
}) {
  const response = await fetch(`${BASE_URL}/api/v1/shipments/pickups/estimate`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(data),
  })
  const result = await response.json()
  console.log("Estimate response:", result)
  if (!response.ok) throw new Error(result.message || "Failed to estimate pickup")
  return result
}

// ✅ Create a single pickup
export async function createPickup(data: {
  pickupAddress: string
  dropoffAddress: string
  recipientName: string
  phone: string
  date: string
  timeWindow: string
  packageType: string
  weight: number
  quantity: number
  specialInstructions?: string
  vehicleType: string
}) {
const apiData = {
    pickupAddress: data.pickupAddress,
    dropoffAddress: data.dropoffAddress,
    recipientName: data.recipientName,
    recipientPhone: data.phone,        // ✅ phone → recipientPhone
    pickupDate: data.date,             // ✅ date → pickupDate
    timeWindow: data.timeWindow,
    packageType: data.packageType,
    weight: data.weight,
    quantity: data.quantity,
    specialInstructions: data.specialInstructions,
    vehicleType: data.vehicleType,
  }

  console.log("Sending to API:", apiData) 

  const response = await fetch(`${BASE_URL}/api/v1/shipments/pickups`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(apiData),
  })
  const result = await response.json()
  console.log("Create pickup response:", result)
  if (!response.ok) throw new Error(result.message || "Failed to create pickup")
  return result
}

// ✅ Get shipment history
export async function getShipmentHistory(userId: string) {
  const response = await fetch(`${BASE_URL}/api/v1/shipments/history/${userId}`, {
    headers: getHeaders(),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to fetch history")
  return result
}

// ✅ Get shipment stats
export async function getShipmentStats(userId: string) {
  const response = await fetch(`${BASE_URL}/api/v1/shipments/stats/${userId}`, {
    headers: getHeaders(),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to fetch stats")
  return result
}

// ✅ Cancel shipment
export async function cancelShipment(shipmentId: string, reason: string) {
  const response = await fetch(`${BASE_URL}/api/v1/shipments/${shipmentId}/cancel`, {
    method: "PATCH",
    headers: getHeaders(),
    body: JSON.stringify({ reason }),  // ✅ send reason
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to cancel shipment")
  return result
}