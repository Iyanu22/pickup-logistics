// app/layout.tsx
import type { Metadata } from "next"
import { Inter } from "next/font/google"  // ✅ only once
import "@/app/globals.css"

const inter = Inter({  // ✅ only once
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  icons: "/icons/favicon.svg"
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}