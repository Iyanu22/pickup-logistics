export const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://pick-up-api-a0ry.onrender.com"

export const endpoints = {
  // Auth
  register: "/api/v1/users/auth/register",
  login: "/api/v1/users/auth/login",
  verifyOtp: "/api/v1/users/auth/verifyOtp",
  resendOtp: "/api/v1/users/auth/resendOtp",
  forgotPassword: "/api/v1/users/auth/forgotPassword",
  resetPassword: (token: string) => `/api/v1/users/auth/resetPassword/${token}`,

  // User
  getProfile: "/api/v1/users/me",
  updateProfile: "/api/v1/users/me",
  updatePassword: "/api/v1/users/updatePassword",
  logout: "/api/v1/users/logout",
  deleteAccount: "/api/v1/users/deleteAccount",

  // Address
  getAddresses: "/api/v1/address",
  createAddress: "/api/v1/address",
  updateAddress: (addressId: string) => `/api/v1/address/${addressId}`,
  deleteAddress: (addressId: string) => `/api/v1/address/${addressId}`,
  setDefaultAddress: (addressId: string) => `/api/v1/address/${addressId}/set-default`,

  // Shipments
  estimatePickup: "/api/v1/shipments/pickups/estimate",
  createPickup: "/api/v1/shipments/pickups",
  createBulkPickup: "/api/v1/shipments/pickups/bulk",
  getShipmentHistory: (userId: string) => `/api/v1/shipments/history/${userId}`,
  cancelShipment: (shipmentId: string) => `/api/v1/shipments/${shipmentId}/cancel`,
  assignDriver: (shipmentId: string) => `/api/v1/shipments/${shipmentId}/assign`,
  pickupShipment: (shipmentId: string) => `/api/v1/shipments/${shipmentId}/pickup`,
  transitShipment: (shipmentId: string) => `/api/v1/shipments/${shipmentId}/transit`,
  deliverShipment: (shipmentId: string) => `/api/v1/shipments/${shipmentId}/deliver`,

  // Invoices
  createInvoice: (shipmentId: string) => `/api/v1/invoices/shipments/${shipmentId}`,
  downloadInvoice: (shipmentId: string) => `/api/v1/invoices/shipments/${shipmentId}/download`,

  // Admin
  adminRegister: "/api/v1/admin/auth/register",
  adminLogin: "/api/v1/admin/auth/login",
  adminGetShipments: "/api/v1/admin/shipments",
  adminGetShipment: (shipmentId: string) => `/api/v1/admin/shipments/${shipmentId}`,
}