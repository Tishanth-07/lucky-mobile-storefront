'use client'
import { createContext, useContext, useState, ReactNode, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, ShoppingBag, Heart, X } from 'lucide-react'

export type ToastType = 'success' | 'error' | 'cart' | 'wish' | 'info'

interface ToastData {
  id: number
  title: string
  sub?: string
  type: ToastType
  productColor?: string // hex code for cart icon circle
  duration?: number
}

interface ToastContextType {
  showToast: (data: Omit<ToastData, 'id'> | string) => void
  removeToast: (id: number) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastData[]>([])

  const showToast = (input: Omit<ToastData, 'id'> | string) => {
    const id = Date.now()
    const newToast: ToastData = typeof input === 'string' 
      ? { id, title: input, type: 'info', duration: 3000 }
      : { id, ...input, duration: input.duration || 3000 }
      
    setToasts((prev) => {
      const updated = [...prev, newToast]
      // Max stack: 4 toasts
      if (updated.length > 4) {
        return updated.slice(updated.length - 4)
      }
      return updated
    })
  }

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[9999] flex flex-col gap-3 pointer-events-none w-full max-w-[400px]">
        <AnimatePresence mode="popLayout" initial={false}>
          {toasts.map((toast) => (
            <ToastItem key={toast.id} toast={toast} onRemove={() => removeToast(toast.id)} />
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

function ToastItem({ toast, onRemove }: { toast: ToastData, onRemove: () => void }) {
  const duration = toast.duration || 3000
  const [isPaused, setIsPaused] = useState(false)

  // Auto remove
  useEffect(() => {
    if (isPaused) return
    const timer = setTimeout(() => {
      onRemove()
    }, duration)
    return () => clearTimeout(timer)
  }, [isPaused, duration, onRemove])

  const getIcon = () => {
    if (toast.productColor) {
      return (
        <div 
          className="w-3 h-3 rounded-full" 
          style={{ backgroundColor: toast.productColor }} 
        />
      )
    }
    switch (toast.type) {
      case 'success':
        return <div className="bg-[#E8F5E9] w-8 h-8 rounded-full flex items-center justify-center"><CheckCircle size={16} color="#2E7D32" /></div>
      case 'error':
        return <div className="bg-[#FEECEC] w-8 h-8 rounded-full flex items-center justify-center"><XCircle size={16} color="#C62828" /></div>
      case 'cart':
        return <div className="bg-lm-surface w-8 h-8 rounded-full flex items-center justify-center"><ShoppingBag size={16} className="text-lm-ink" /></div>
      case 'wish':
        return <div className="bg-[#FDF0F0] w-8 h-8 rounded-full flex items-center justify-center"><Heart size={16} color="#ef4444" className="stroke-red-500" /></div>
      default:
        return <div className="bg-lm-surface w-8 h-8 rounded-full flex items-center justify-center"><span className="text-lm-ink font-bold text-[14px]">i</span></div>
    }
  }

  return (
    <motion.div
      layout
      initial={{ x: 360, opacity: 0, scale: 0.92 }}
      animate={{ x: 0, opacity: 1, scale: 1 }}
      exit={{ x: 360, opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="pointer-events-auto relative w-full bg-white rounded-[12px] border border-lm-border overflow-hidden"
      style={{
        boxShadow: '0 8px 24px rgba(0,0,0,0.10), 0 0 0 1px rgba(0,0,0,0.04)'
      }}
    >
      <div className="p-4 flex gap-3 items-start">
        {/* Left: icon */}
        <div className="flex-shrink-0 mt-0.5">
          {getIcon()}
        </div>

        {/* Middle: Content */}
        <div className="flex-1 min-w-0 pr-2">
          <p className="font-body font-semibold text-[14px] text-lm-ink truncate">
            {toast.title}
          </p>
          {toast.sub && (
            <p className="text-[12px] text-lm-muted mt-0.5 line-clamp-2">
              {toast.sub}
            </p>
          )}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 flex-shrink-0 mt-0.5">
          {toast.type === 'cart' && (
            <a href="/cart" className="text-lm-accent text-[12px] font-semibold hover:underline">
              View Cart →
            </a>
          )}
          <button 
            onClick={onRemove}
            className="w-5 h-5 rounded-full text-lm-muted hover:text-lm-ink hover:bg-lm-surface flex items-center justify-center transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Bottom: Progress Bar */}
      <div className="h-[2px] w-full bg-lm-border absolute bottom-0 left-0">
        <motion.div
          className="h-full bg-lm-accent origin-left"
          initial={{ scaleX: 1 }}
          animate={{ scaleX: isPaused ? undefined : 0 }}
          transition={{ duration: isPaused ? 0 : duration / 1000, ease: 'linear' }}
        />
      </div>
    </motion.div>
  )
}

export const useToast = () => {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}