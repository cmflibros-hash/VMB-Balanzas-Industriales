import React from 'react'

interface PanelProps {
  children: React.ReactNode
  title?: string
  className?: string
}

export const Panel: React.FC<PanelProps> = ({ children, title, className = '' }) => {
  return (
    <div className={`bg-white border border-vmb-border rounded-lg p-6 ${className}`}>
      {title && (
        <h2 className="text-lg font-bold text-vmb-text mb-4 pb-3 border-b border-vmb-border">
          {title}
        </h2>
      )}
      {children}
    </div>
  )
}
