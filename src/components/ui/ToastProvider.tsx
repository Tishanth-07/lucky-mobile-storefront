// FILE: components/ui/ToastProvider.tsx
'use client'
import { createContext, useContext, useState, ReactNode } from 'react'

interface Toast {
  id: number
  message: string
  type: 'success' | 'error' | 'info'
}

interface ToastContextType {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now()
    setToasts(p => [...p, { id, message, type }])
    setTimeout(() => {
      setToasts(p => p.filter(t => t.id !== id))
    }, 4000)
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
        {toasts.map(toast => (
          <div 
            key={toast.id} 
            className="pointer-events-auto bg-midnight text-white px-5 py-3 rounded-md shadow-md min-w-[300px] flex items-center justify-between"
          >
            <span className="font-poppins text-[14px] font-medium">{toast.message}</span>
            {toast.type === 'success' && <span className="text-green text-[18px]">✓</span>}
            {toast.type === 'error' && <span className="text-red text-[18px]">!</span>}
            {toast.type === 'info' && <span className="text-saffron text-[18px]">i</span>}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}