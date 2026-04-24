// lib/api/address.ts
import { BASE_URL, endpoints } from "./config"

const getHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
})

// Get all addresses
export async function getAddresses() {
  const response = await fetch(`${BASE_URL}${endpoints.getAddresses}`, {
    headers: getHeaders(),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to fetch addresses")
  return result
}

// Create address
export async function createAddress(data: {
  street: string
  city: string
  state: string
  country: string
}) {
  const response = await fetch(`${BASE_URL}${endpoints.createAddress}`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(data),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to create address")
  return result
}

// Update address
export async function updateAddress(addressId: string, data: {
  street?: string
  city?: string
  state?: string
  country?: string
}) {
  const response = await fetch(`${BASE_URL}${endpoints.updateAddress(addressId)}`, {
    method: "PATCH",
    headers: getHeaders(),
    body: JSON.stringify(data),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to update address")
  return result
}

// Delete address
export async function deleteAddress(addressId: string) {
  const response = await fetch(`${BASE_URL}${endpoints.deleteAddress(addressId)}`, {
    method: "DELETE",
    headers: getHeaders(),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to delete address")
  return result
}

// Set default address
export async function setDefaultAddress(addressId: string) {
  const response = await fetch(`${BASE_URL}${endpoints.setDefaultAddress(addressId)}`, {
    method: "PATCH",
    headers: getHeaders(),
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || "Failed to set default address")
  return result
}