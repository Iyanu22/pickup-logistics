"use client";
import Image from "next/image";

import NavLogo from '../public/icons/logo_black.svg'
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

const navLinks = [
  {label: "Home", href: "/"},
  {label: "Services", href: "#"},
  {label: "Schedule Pickup", href: "schedule-pickup"},
  {label: "Track Shipment", href: "track-shipment"},
  {label: "Pricing", href: "#"},
  {label: "About", href: "#"},
]

const OnboardingNavLinks = [
  {label: "Need Help?", href: "/support"},
  
]

const authButtons=[
  {label: "Login", href:"./login", 
    desktopClass:"text-accent-color border border-secondary-color px-4 py-1 rounded-sm text-sm mx-2",
    mobileClass:"text-accent-color border border-secondary-color px-4 py-1.5 rounded-sm text-sm w-full"},
  {label: "Sign up", href:"./signup", 
    desktopClass: "bg-accent-color text-neutral-color px-4 py-1 rounded-sm text-sm",
    mobileClass:"bg-accent-color text-neutral-color px-4 py-1.5 rounded-sm text-sm w-full"
  },
]
export default function Navbar() {
  const [IsOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const currentNav = pathname === "/onboarding" ? OnboardingNavLinks : navLinks;

  const isOnboarding = pathname === "/onboarding";

  return (
    <nav className="flex items-center justify-between px-10 lg:px-19 py-4 relative">
      <div className="flex items-center gap-2">
        <span className="text-xl">
          <Link
            href="/"
          >
            <Image
              src={NavLogo}
              alt="LogisticsPro_logo"
              width={120}
              height={100}
              className="w-auto h-auto shrink-0"
              priority
            />
          </Link>
        </span>
      </div>
      <div 
        className={` gap-6 text-base font-bold 
          ${isOnboarding ? 'block': 'hidden md:flex'} item-center whitespace-nowrap`
        }
      >
        {currentNav.map((link)=> (
          <Link key={link.label} href={link.href} 
            className={`hover:text-accent-color duration-500 ${isOnboarding ? 'text-black': 'text-primary'}`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      { !isOnboarding && (
        <>
          <div className="hidden md:flex gap-3 item-center whitespace-nowrap">
            {authButtons.map((button)=>(
              <Link key={button.label} href={button.href}>
                <button className={button.desktopClass}>
                  {button.label}
                </button>
              </Link>
              
            ))}
          
          </div>
          <button className="md:hidden ml-auto" onClick={() => setIsOpen(!IsOpen)}>
            {IsOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          {/* mobile dropdown */}
          {IsOpen && (
            <>
              <div className="md:hidden flex flex-col px-6 py-4 gap-4 top-full z-50 shadow-md item-center left-0 right-0 text-base font-bold text-gray-600 absolute bg-white w-full ">
                <div className="flex flex-col gap-4 text-center">
                  {navLinks.map((link)=> (
                    <a key={link.label} href={link.href} className="hover:text-accent-color duration-500">{link.label}</a>
                  ))}
                </div>
                <hr className="border-gray-200" />
                <div className="flex flex-col gap-4">
                  {authButtons.map((button)=>(
                    <Link key={button.label} href={button.href}>
                      <button className={button.mobileClass}>
                        {button.label}
                      </button>

                    </Link>
                    
                  ))}
              
                </div>
              </div>
            </>
          )}
        </>
      )}
    </nav>
  );
}
