import React from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  isOpen: boolean
  title: string
  children: React.ReactNode
  onClose: () => void
  footer?: React.ReactNode
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  title,
  children,
  onClose,
  footer
}) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full mx-6">
        <div className="flex justify-between items-center px-6 py-4 border-b border-vmb-border">
          <h2 className="text-xl font-bold text-vmb-text">{title}</h2>
          <button
            onClick={onClose}
            className="text-vmb-gray-500 hover:text-vmb-text"
          >
            <X size={24} />
          </button>
        </div>
        <div className="px-6 py-4">
          {children}
        </div>
        {footer && (
          <div className="px-6 py-4 border-t border-vmb-border flex justify-end gap-3">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}
