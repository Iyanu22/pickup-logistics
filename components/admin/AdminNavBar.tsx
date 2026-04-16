"use client";
import { Search, Menu } from "lucide-react";
import Image from "next/image";

interface AdminNavBarProps {
  onMenuClick?: () => void  // ✅ receives hamburger click from layout
}

export default function AdminNavBar({ onMenuClick }: AdminNavBarProps) {
  return (
    <div className="flex items-center justify-between px-4 md:px-6 py-4 bg-primary-color border-b border-white/10">
      
      {/* Left - hamburger + title */}
      <div className="flex items-center gap-3">
        {/* ✅ hamburger - only on mobile */}
        <button
          onClick={onMenuClick}
          className="md:hidden text-white hover:text-gray-300"
        >
          <Menu size={24} />
        </button>
        <h1 className="text-white font-bold text-lg">Dashboard</h1>
      </div>

      {/* Right - search and profile */}
      <div className="flex items-center gap-2 md:gap-4">
        
        {/* Search - hidden on mobile */}
        <div className="hidden md:flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
          <Search size={16} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search by shipment ID..."
            className="bg-transparent text-sm text-white placeholder-gray-400 outline-none w-48"
          />
        </div>

        {/* Profile */}
        <div className="flex items-center gap-2 md:gap-3">
          <div className="w-9 h-9 rounded-full overflow-hidden shrink-0">
            <Image
              src="/images/profile.jpg"
              alt="Profile Picture"
              width={36}
              height={36}
              className="w-full h-full object-cover"
            />
          </div>
          {/* name - hidden on mobile */}
          <div className="hidden md:block">
            <p className="text-white text-sm font-medium">Vincent Felix</p>
            <p className="text-gray-400 text-xs">vincentfelix3@gmail.com</p>
          </div>
        </div>

      </div>
    </div>
  );
}