"use client";
import { Search } from "lucide-react";
import Image from "next/image";

export default function AdminNavBar() {
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-primary-color border-b border-white/10">
      {/* page title */}
      <h1 className="text-white font-bold text-lg">Dashboard</h1>
      {/*  Search bar and profile */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
          <Search size={16} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search by shipment ID..."
            className="bg-transparent text-sm text-white placeholder-gray-400 outline-none w-48"
          />
        </div>
        {/* Profile */}
        <div className="flex items-center gap-3">
          <Image
            src="/images/profile.jpg"
            alt="Profile Picture"
            width={30}
            height={30}
            className="rounded-full object-cover w-9 h-9 "
          />
          <div>
            <p className="text-white text-sm font-medium ">Vincent Felix</p>
            <p className="text-gray-400 text-xs">vincentfelix3@gmail.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
