import React from 'react'

interface PageHeaderProps {
  title: string
  subtitle?: string
  icon?: React.ReactNode
  action?: React.ReactNode
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  icon,
  action
}) => {
  return (
    <div className="flex justify-between items-start mb-6">
      <div className="flex items-center gap-4">
        {icon && <div className="text-vmb-accent text-3xl">{icon}</div>}
        <div>
          <h1 className="text-3xl font-bold text-vmb-text">{title}</h1>
          {subtitle && <p className="text-vmb-gray-500 mt-1">{subtitle}</p>}
        </div>
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}
