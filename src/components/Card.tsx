import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  borderColor?: 'red' | 'orange' | 'green' | 'blue'
}

export const Card: React.FC<CardProps> = ({ children, className = '', onClick, borderColor }) => {
  const borderClass = borderColor ? {
    red: 'border-l-4 border-l-red-600',
    orange: 'border-l-4 border-l-orange-600',
    green: 'border-l-4 border-l-green-600',
    blue: 'border-l-4 border-l-blue-600'
  }[borderColor] : ''

  return (
    <div
      onClick={onClick}
      className={`
        bg-white border border-vmb-border rounded-lg p-6 shadow-sm
        hover:shadow-md transition-shadow duration-200
        ${onClick ? 'cursor-pointer' : ''}
        ${borderClass}
        ${className}
      `}
    >
      {children}
    </div>
  )
}
