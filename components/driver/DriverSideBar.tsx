// components/driver/DriverSideBar.tsx
"use client"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Package, BarChart2, Settings, X } from "lucide-react"

interface DriverSideBarProps {
  onClose?: () => void
}

const menuLinks = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/driver" },
  { label: "Shipments", icon: Package, href: "/driver/shipments" },
  { label: "Earnings", icon: BarChart2, href: "/driver/earnings" },
  { label: "Settings", icon: Settings, href: "/driver/settings" },
]

export default function DriverSideBar({ onClose }: DriverSideBarProps) {
  const pathname = usePathname()

  return (
    <div className="w-64 h-full bg-primary-color text-white flex flex-col">

      {/* Logo + close button */}
      <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
        <h1 className="text-xl font-bold text-accent-color">Dashboard</h1>
        <button onClick={onClose} className="md:hidden text-white hover:text-gray-300">
          <X size={20} />
        </button>
      </div>

      {/* Nav Links */}
      <nav className="flex flex-col gap-1 px-3 py-4 flex-1 overflow-y-auto">
        {menuLinks.map((link) => {
          const Icon = link.icon
          const isActive = pathname === link.href
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition
                ${isActive
                  ? "bg-accent-color text-white"
                  : "text-gray-400 hover:bg-white/10 hover:text-white"
                }`}
            >
              <Icon size={18} />
              <span>{link.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* User Profile */}
      <div className="px-6 py-4 border-t border-white/10 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full overflow-hidden shrink-0">
          <Image
            src="/images/profile.jpg"
            alt="Profile"
            width={36}
            height={36}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium truncate">Musa Bello</p>
          <p className="text-xs text-gray-400 truncate">+0.348012345678</p>
        </div>
      </div>

    </div>
  )
}