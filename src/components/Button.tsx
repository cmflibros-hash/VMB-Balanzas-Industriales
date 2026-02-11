import React from 'react'

interface ButtonProps {
  children: React.ReactNode
  size?: 'xs' | 'sm' | 'md' | 'lg'
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'ghost'
  disabled?: boolean
  onClick?: () => void
  className?: string
  title?: string
}

export const Button: React.FC<ButtonProps> = ({
  children,
  size = 'md',
  variant = 'secondary',
  disabled = false,
  onClick,
  className = '',
  title = ''
}) => {
  const sizeClasses = {
    xs: 'px-2 py-1 text-xs',
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  }

  const variantClasses = {
    primary: 'bg-vmb-accent text-white hover:bg-blue-700 disabled:bg-gray-400',
    secondary: 'bg-vmb-gray-100 text-vmb-text hover:bg-vmb-gray-300 disabled:bg-gray-200',
    danger: 'bg-vmb-danger text-white hover:bg-red-700 disabled:bg-gray-400',
    success: 'bg-vmb-success text-white hover:bg-green-700 disabled:bg-gray-400',
    ghost: 'bg-transparent text-vmb-accent hover:bg-vmb-accent-light disabled:text-gray-400'
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        rounded-md font-medium transition-colors duration-200
        disabled:cursor-not-allowed
        ${className}
      `}
    >
      {children}
    </button>
  )
}
