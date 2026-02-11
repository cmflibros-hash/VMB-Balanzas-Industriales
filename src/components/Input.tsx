import React from 'react'

interface InputProps {
  type?: string
  placeholder?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  label?: string
  disabled?: boolean
  className?: string
}

export const Input: React.FC<InputProps> = ({
  type = 'text',
  placeholder = '',
  value,
  onChange,
  label,
  disabled = false,
  className = ''
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-vmb-text mb-1">
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`
          w-full px-3 py-2 border border-vmb-border rounded-md
          text-vmb-text placeholder-vmb-gray-500
          focus:outline-none focus:ring-2 focus:ring-vmb-accent
          disabled:bg-vmb-gray-100 disabled:cursor-not-allowed
          ${className}
        `}
      />
    </div>
  )
}
