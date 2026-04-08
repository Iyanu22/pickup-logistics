// lib/api/config.ts
export const BASE_URL = "https://pick-up-api-a0ry.onrender.com"

export const endpoints = {
  register: "/api/v1/users/auth/register",
  login: "/api/v1/users/auth/login",
  verifyOtp: "/api/v1/users/auth/verifyOtp",
  resendOtp: "/api/v1/users/auth/resendOtp",
  forgotPassword: "/api/v1/users/auth/forgotPassword",
  resetPassword: (token: string) => `/api/v1/users/auth/resetPassword/${token}`,
}