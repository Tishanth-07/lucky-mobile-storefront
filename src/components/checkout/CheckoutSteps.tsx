// FILE: components/checkout/CheckoutSteps.tsx
'use client'
import { Check } from 'lucide-react'

const steps = [
  { id: 1, label: 'Information' },
  { id: 2, label: 'Delivery' },
  { id: 3, label: 'Payment' }
]

export default function CheckoutSteps({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex items-center justify-between relative mb-12 max-w-lg mx-auto">
      {/* Background Line */}
      <div className="absolute top-1/2 left-0 w-full h-[2px] bg-border -z-10 -translate-y-1/2" />
      
      {/* Active Line Progress */}
      <div 
        className="absolute top-1/2 left-0 h-[2px] bg-midnight -z-10 -translate-y-1/2 transition-all duration-300"
        style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
      />

      {steps.map(step => {
        const isCompleted = step.id < currentStep
        const isActive = step.id === currentStep
        
        return (
          <div key={step.id} className="flex flex-col items-center gap-3">
            <div 
              className={`w-10 h-10 rounded-full flex items-center justify-center font-poppins text-[14px] font-bold transition-colors ${
                isCompleted 
                  ? 'bg-midnight text-white' 
                  : isActive 
                    ? 'bg-midnight text-white ring-4 ring-bg' 
                    : 'bg-white text-text-3 border-2 border-border'
              }`}
            >
              {isCompleted ? <Check size={18} /> : step.id}
            </div>
            <span className={`font-poppins text-[12px] uppercase tracking-widest font-bold ${
              isActive || isCompleted ? 'text-midnight' : 'text-text-3'
            }`}>
              {step.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}
