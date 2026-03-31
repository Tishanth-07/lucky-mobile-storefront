'use client'
import { CheckCircle, XCircle, Info, X } from 'lucide-react'
import { ToastType } from '@/types'

interface ToastProps {
  toast: ToastType
  onDismiss: (id: string) => void
}

export default function Toast({ toast, onDismiss }: ToastProps) {
  const icons = {
    success: <CheckCircle size={15} className="text-lime flex-shrink-0" />,
    error: <XCircle size={15} className="text-error flex-shrink-0" />,
    info: <Info size={15} className="text-lime flex-shrink-0" />,
  }

  return (
    <div
      className="flex items-center gap-2.5
                 bg-text-primary text-white
                 px-4 py-3 rounded-md
                 min-w-[240px] max-w-xs
                 border-l-[3px] border-lime
                 shadow-md"
    >
      {icons[toast.type]}
      <span className="text-sm font-medium flex-1">{toast.message}</span>
      <button
        onClick={() => onDismiss(toast.id)}
        className="text-white/50 hover:text-white transition-colors"
        aria-label="Dismiss"
      >
        <X size={14} />
      </button>
    </div>
  )
}
