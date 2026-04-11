// components/admin/CardHeader.tsx
import { ChevronDown, LucideIcon } from "lucide-react"

interface CardHeaderProps {
  title: string
  action?: string
  onActionClick?: () => void
  textColor?: string
  icon?:LucideIcon
  iconColor?: string
  buttonSize?: string
  showChevron?: boolean
  chevronColor?: string
}

export default function CardHeader({ 
  title, 
  action, 
  onActionClick,
  textColor,
  icon: Icon,
  iconColor,
  buttonSize,
  showChevron = false,
  chevronColor,
}: CardHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      {/* Tithe with icon */}
      <div className="flex items-center gap-2">
        {Icon && (
      <div className="flex items-center justify-center">
        <Icon size={14} className={iconColor} />
      </div>
      )}
      <h3 className={`${textColor} font-semibold text-md`}>{title}</h3>
      </div>
      {action && (
        <button
          onClick={onActionClick}
          className={buttonSize}
        >
          {action}
          {showChevron && <ChevronDown size={14} className={chevronColor} />} 
        </button>
      )}
    </div>
  )
}