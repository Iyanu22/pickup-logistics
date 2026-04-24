// components/driver/DriverNavBar.tsx
"use client"
import { Menu } from "lucide-react"
import Image from "next/image"

interface DriverNavBarProps {
  onMenuClick?: () => void
}

export default function DriverNavBar({ onMenuClick }: DriverNavBarProps) {
  return (
    <div className="flex items-center justify-between px-4 md:px-6 py-4 bg-primary-color border-b border-white/10">
      
      {/* Left - hamburger + title */}
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="md:hidden text-white">
          <Menu size={24} />
        </button>
        <h1 className="text-white font-bold text-lg">Dashboard</h1>
      </div>

      {/* Right - profile */}
      <div className="flex items-center gap-2 md:gap-3">
        <div className="w-9 h-9 rounded-full overflow-hidden shrink-0">
          <Image
            src="/images/profile.jpg"
            alt="Profile"
            width={36}
            height={36}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="hidden md:block">
          <p className="text-white text-sm font-medium">Musa Bello</p>
          <p className="text-gray-400 text-xs">+0.348012345678</p>
        </div>
      </div>

    </div>
  )
}