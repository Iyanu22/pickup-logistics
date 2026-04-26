// lib/api/driver.ts
import { BASE_URL } from "./config"

const getHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
})

// ✅ Create driver profile (onboard)
export async function createDriverProfile(data: {
  licenseNumber: string
  vehicleType: string
  vehiclePlateNumber: string
}) {
  const response = await fetch(`${BASE_URL}/api/v1/drivers`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(data),
  })
  const result = await response.json()
  console.log("Create driver profile:", result)
  if (!response.ok) throw new Error(result.message || "Failed to create driver profile")
  return result
}

// ✅ List all drivers
export async function getAllDrivers() {
  const response = await fetch(`${BASE_URL}/api/v1/drivers`, {
    headers: getHeaders(),
  })
  const result = await response.json()
  console.log("All drivers:", result)
  if (!response.ok) throw new Error(result.message || "Failed to fetch drivers")
  return result
}

// ✅ Get own driver profile
export async function getDriverProfile() {
  const response = await fetch(`${BASE_URL}/api/v1/drivers/me`, {
    headers: getHeaders(),
  })
  const result = await response.json()
  console.log("Driver profile:", result)
  if (!response.ok) throw new Error(result.message || "Failed to fetch driver profile")
  return result
}

// ✅ Update own availability
export async function updateAvailability(isAvailable: boolean) {
  const response = await fetch(`${BASE_URL}/api/v1/drivers/me/availability`, {
    method: "PATCH",
    headers: getHeaders(),
    body: JSON.stringify({ isAvailable }),
  })
  const result = await response.json()
  console.log("Update availability:", result)
  if (!response.ok) throw new Error(result.message || "Failed to update availability")
  return result
}

// ✅ Get a driver profile by ID
export async function getDriverById(driverProfileId: string) {
  const response = await fetch(`${BASE_URL}/api/v1/drivers/${driverProfileId}`, {
    headers: getHeaders(),
  })
  const result = await response.json()
  console.log("Driver by ID:", result)
  if (!response.ok) throw new Error(result.message || "Failed to fetch driver")
  return result
}

// ✅ Update a driver profile by ID
export async function updateDriverProfile(driverProfileId: string, data: {
  licenseNumber?: string
  vehicleType?: string
  vehiclePlateNumber?: string
}) {
  const response = await fetch(`${BASE_URL}/api/v1/drivers/${driverProfileId}`, {
    method: "PATCH",
    headers: getHeaders(),
    body: JSON.stringify(data),
  })
  const result = await response.json()
  console.log("Update driver profile:", result)
  if (!response.ok) throw new Error(result.message || "Failed to update driver profile")
  return result
}

// ✅ Delete a driver profile by ID
export async function deleteDriverProfile(driverProfileId: string) {
  const response = await fetch(`${BASE_URL}/api/v1/drivers/${driverProfileId}`, {
    method: "DELETE",
    headers: getHeaders(),
  })
  const result = await response.json()
  console.log("Delete driver profile:", result)
  if (!response.ok) throw new Error(result.message || "Failed to delete driver profile")
  return result
}

// ✅ Get driver performance metrics
export async function getDriverMetrics(userId: string) {
  const response = await fetch(`${BASE_URL}/api/v1/drivers/${userId}/metrics`, {
    headers: getHeaders(),
  })
  const result = await response.json()
  console.log("Driver metrics:", result)
  if (!response.ok) throw new Error(result.message || "Failed to fetch driver metrics")
  return result
}