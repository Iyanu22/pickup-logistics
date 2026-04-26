// app/(auth)/layout.tsx
import Image from "next/image"
import SidebarIcon from '../../public/icons/sidebar_auth.svg';
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">

      {/* Left side - sticky image */}
      <div className="hidden lg:block w-1/2 sticky top-0 h-screen shrink-0">  {/* ✅ sticky top-0 h-screen */}
        <Image
          src={SidebarIcon}
          alt="Pickup delivery"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Text over image */}
      
      </div>

      {/* Right side - scrollable form */}
      <div className="w-full lg:w-1/2 overflow-y-auto">  {/* ✅ overflow-y-auto */}
        <div className="flex justify-center px-6 py-10">
          <div className="w-full max-w-md">
            {children}
          </div>
        </div>
      </div>

    </div>
  )
}