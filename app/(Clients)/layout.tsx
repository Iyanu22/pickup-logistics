// app/(Clients)/layout.tsx
import type { Metadata } from "next"
import Navbar from "@/components/Navbar"
import Footer from "@/components/footers/Footer"

export const metadata: Metadata = {
  title: "Pickup Logistics",
  description: "Ship locally and internationally with Pickup Logistics",
  icons: "/icons/favicon.svg"
}

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div>
      <Navbar />
      {children}
      <Footer />
    </div>
  )
}