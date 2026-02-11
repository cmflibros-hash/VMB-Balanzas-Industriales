import React from 'react'

interface BadgeProps {
  text: string
  status?: 'pending' | 'warning' | 'success' | 'danger' | 'info'
}

export const Badge: React.FC<BadgeProps> = ({ text, status = 'info' }) => {
  const statusClasses = {
    pending: 'bg-vmb-gray-100 text-vmb-text',
    warning: 'bg-orange-100 text-orange-800',
    success: 'bg-green-100 text-green-800',
    danger: 'bg-red-100 text-red-800',
    info: 'bg-vmb-accent-light text-vmb-accent'
  }

  return (
    <span
      className={`
        inline-block px-3 py-1 rounded-full text-xs font-semibold
        ${statusClasses[status]}
      `}
    >
      {text}
    </span>
  )
}
