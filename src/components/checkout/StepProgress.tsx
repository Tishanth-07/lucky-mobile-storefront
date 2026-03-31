'use client'
import { MapPin, Package, CreditCard, CheckCircle } from 'lucide-react'
import { CheckoutStep } from '@/types'

interface Props { step: CheckoutStep }

const steps = [
  { id: 1, label: 'Address',  sub: 'Step 1', icon: MapPin    },
  { id: 2, label: 'Shipping', sub: 'Step 2', icon: Package   },
  { id: 3, label: 'Payment',  sub: 'Step 3', icon: CreditCard },
]

export default function StepProgress({ step }: Props) {
  return (
    <div className="flex items-start justify-between mb-10 px-2">
      {steps.map((s, i) => {
        const Icon     = s.icon
        const isActive = step === s.id
        const isDone   = step > s.id

        return (
          <div key={s.id} className="flex items-center flex-1">
            <div className="flex items-center gap-3">
              {/* Step circle — Figma exact */}
              <div
                className="step-icon"
                style={{
                  background:  isDone ? 'var(--c-midnight)' : isActive ? 'var(--c-midnight)' : 'var(--c-bg)',
                  color:       isDone || isActive ? '#fff' : 'var(--c-text-3)',
                  border:      isActive || isDone ? 'none' : '1.5px solid var(--c-border-2)',
                }}
              >
                {isDone
                  ? <CheckCircle size={17} />
                  : <Icon size={16} />
                }
              </div>

              {/* Labels */}
              <div>
                <p className="text-[11px] font-medium" style={{ color: isDone || isActive ? 'var(--c-text-3)' : 'var(--c-text-3)' }}>
                  {s.sub}
                </p>
                <p
                  className="text-[15px] font-bold leading-tight"
                  style={{
                    fontFamily: 'var(--font-poppins), sans-serif',
                    color: isActive ? 'var(--c-text)' : isDone ? 'var(--c-text-3)' : 'var(--c-text-3)',
                  }}
                >
                  {s.label}
                </p>
              </div>
            </div>

            {/* Connector line */}
            {i < steps.length - 1 && (
              <div className="flex-1 mx-4 mt-4">
                <div
                  className="h-[1px] w-full"
                  style={{ background: 'var(--c-border-2)' }}
                />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}