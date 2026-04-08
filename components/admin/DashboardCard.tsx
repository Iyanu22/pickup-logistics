interface DashboardCardProps {
    title: string
    children:  React.ReactNode
    action ?: string
}
export default function DashboardCard({title, children, action}: DashboardCardProps) {
    return (
        <div className="bg-statcard-color rounded-xl px-4">
        <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold text-sm">{title}</h3>
            {action && (
                <button className="text-accent-color text-xs">{action}</button>
            )}
        </div>
        {/* child content */}
        {children}
        </div>
    )

}