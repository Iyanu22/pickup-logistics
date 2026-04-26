// lib/api/payments.ts
import { BASE_URL } from "./config"

const getHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
})

// ✅ Initiate payment for a shipment
export async function initiatePayment(shipmentId: string, data: {
  amount: number
  currency: string
  method: string
}) {
  const response = await fetch(`${BASE_URL}/api/v1/payments/shipments/${shipmentId}`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(data),
  })
  const result = await response.json()
  console.log("Initiate payment response:", result)
  if (!response.ok) throw new Error(result.message || "Failed to initiate payment")
  return result
}

// ✅ Update payment status
export async function updatePaymentStatus(paymentId: string, data: {
  status: "success" | "failed" 
  stripePaymentIntentId?: string
}) {
  const response = await fetch(`${BASE_URL}/api/v1/payments/${paymentId}/status`, {
    method: "PATCH",
    headers: getHeaders(),
    body: JSON.stringify(data),
  })
  const result = await response.json()
  console.log("Update payment status response:", result)
  if (!response.ok) throw new Error(result.message || "Failed to update payment status")
  return result
}

// ✅ Upload payment receipt
export async function uploadReceipt(paymentId: string, receiptUrl: string) {
  const response = await fetch(`${BASE_URL}/api/v1/payments/${paymentId}/receipt`, {
    method: "PATCH",
    headers: getHeaders(),
    body: JSON.stringify({ receiptUrl }),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to upload receipt")
  return result
}
export async function getPaymentByShipment(shipmentId: string) {
  const response = await fetch(`${BASE_URL}/api/v1/payments/shipments/${shipmentId}`, {
    headers: getHeaders(),
  })
  const result = await response.json()
  console.log("Get payment response:", result)
  if (!response.ok) throw new Error(result.message || "Failed to get payment")
  return result
}