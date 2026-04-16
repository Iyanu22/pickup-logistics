// app/(AdminDashboard)/layout.tsx
"use client"
import { useState } from "react"
import SideBar from "@/components/admin/SideBar"
import AdminNavBar from "@/components/admin/AdminNavBar"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden">
      
      {/* Sidebar - hidden on mobile */}
      <div className={`
        fixed inset-y-0 left-0 z-50 transition-transform duration-300
        md:relative md:translate-x-0
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <SideBar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Overlay - shows on mobile when sidebar is open */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminNavBar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 md:p-6 bg-primary-color overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}