export type Role = "buyer" | "seller"
export interface user{
    id: string
    email: string
    phone: string
    role: Role
}
export interface SignupFormData{
    fullName: string
    email: string
    phone: string
    password: string
    role: Role
}