// import LoginForm from "@/components/auth/LoginForm";

// app/(auth)/login/page.tsx
"use client"
import { useRouter } from "next/navigation"
import { User, Truck } from "lucide-react"
import Link from "next/link"

const loginOptions = [
  {
    label: "Login as User",
    description: "Manage your shipments",
    icon: User,
    href: "/login/user",
    color: "border-blue-500 hover:bg-blue-50",
    iconColor: "text-blue-500",
  },
  {
    label: "Login as Driver",
    description: "Manage your deliveries",
    icon: Truck,
    href: "/login/driver",
    color: "border-accent-color hover:bg-orange-50",
    iconColor: "text-accent-color",
  },
]

export default function LoginSelectionPage() {
  const router = useRouter()

  return (
    <div className="w-full max-w-md">
      <h1 className="text-3xl font-bold text-gray-800 text-center">Welcome Back</h1>
      <p className="text-base text-gray-500 mt-1 text-center">
        Select your account type to continue
      </p>

      <div className="flex flex-col gap-4 mt-8">
        {loginOptions.map((option) => {
          const Icon = option.icon
          return (
            <button
              key={option.label}
              onClick={() => router.push(option.href)}
              className={`flex items-center gap-4 p-4 border-2 rounded-xl transition cursor-pointer ${option.color}`}
            >
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                <Icon size={24} className={option.iconColor} />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-800">{option.label}</p>
                <p className="text-sm text-gray-500">{option.description}</p>
              </div>
            </button>
          )
        })}
      </div>

      <p className="text-center text-sm mt-6">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-accent-color hover:underline">
          Sign up here
        </Link>
      </p>
    </div>
  )
}