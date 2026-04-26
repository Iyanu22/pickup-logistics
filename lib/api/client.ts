// lib/api/client.ts
import { BASE_URL } from "./config"

const getHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
})

// Get shipment stats
export async function getShipmentStats(userId: string) {
  const response = await fetch(`${BASE_URL}/api/v1/shipments/stats/${userId}`, {
    headers: getHeaders(),
  })
  const result = await response.json()
  console.log("Shipment stats:", result)
  if (!response.ok) throw new Error(result.message || "Failed to fetch stats")
  return result
}

// Get shipment history
export async function getShipmentHistory(userId: string) {
  const response = await fetch(`${BASE_URL}/api/v1/shipments/history/${userId}`, {
    headers: getHeaders(),
  })
  const result = await response.json()
  console.log("Shipment history:", result)
  if (!response.ok) throw new Error(result.message || "Failed to fetch history")
  return result
}

// Cancel shipment
export async function cancelShipment(shipmentId: string) {
  const response = await fetch(`${BASE_URL}/api/v1/shipments/${shipmentId}/cancel`, {
    method: "PATCH",
    headers: getHeaders(),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to cancel shipment")
  return result
}