import { z } from "zod"
export const signupSchema = z.object({
    fullName: z.string().min(2, "Name is too short"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Invalid phone number") .regex(/^\+[1-9][0-9]{6,14}$/,
         "Phone number must start with + and country code e.g +2348100005555"),
    companyName: z.string().optional(),
    homeAddress: z.string().min(5, "Address too short"),
    zipCode: z.string().min(4, "Invalid zip code"),
    country: z.string().min(1, "Please select a country"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    terms: z.boolean().refine(val => val === true, {message: "You must accept the terms"}),
    
}).refine(data => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],

})  
export type SignupFormData = z.infer<typeof signupSchema>
