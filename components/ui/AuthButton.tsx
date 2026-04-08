// components/ui/Button.tsx
interface ButtonProps {
  label: string
  onClick?: () => void
  type?: "button" | "submit" | "reset"
  variant?: "primary" | "outline" | "google" | "forgot"
  className?: string
  fullWidth?: boolean
  isLoading?: boolean     
  loadingText?: string     
  disabled?: boolean 
}

export default function Button({
  label,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  fullWidth = false,
   isLoading = false,        
  loadingText,              
  disabled = false
}: ButtonProps) {
  const baseClass = "py-2 rounded-md font-medium transition cursor-pointer disabled:opacity-50"
  
  const variants = {
    primary: "bg-accent-color text-white hover:bg-orange-600",
    forgot: "bg-accent-color text-white hover:bg-orange-600 mt-6",
    outline: "border border-secondary-color text-accent-color hover:bg-gray-50",
    google: "border-2 border-gray-300 text-gray-700 hover:bg-gray-50",
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClass} ${variants[variant]} ${fullWidth ? "w-full" : "px-4"} ${className}`}
    >
      {isLoading ? (loadingText || "Loading...") : label}
    </button>
  )
}