// FILE: components/home/TrustSection.tsx
import { ShieldCheck, Zap, RotateCcw, CreditCard } from 'lucide-react'

export default function TrustSection() {
  const trustData = [
    { icon: ShieldCheck, title: '100% Genuine Products', desc: 'Every device is TRCSL approved and sourced from authorized Sri Lankan distributors.' },
    { icon: Zap, title: 'Same-Day Delivery', desc: 'Order before 2 PM for same-day delivery in Jaffna district.' },
    { icon: RotateCcw, title: '14-Day Easy Returns', desc: 'Return within 14 days for a full refund. No questions asked.' },
    { icon: CreditCard, title: '0% Installment Plan', desc: '12-month interest-free plans through all major Sri Lankan banks.' }
  ]

  return (
    <section style={{ background: 'var(--c-white)', padding: '64px 0', borderTop: '1px solid var(--c-border)' }}>
      <div className="lm-container grid grid-cols-1 md:grid-cols-4 gap-[20px]">
        
        {trustData.map((item, i) => {
          const Icon = item.icon
          return (
            <div key={i} style={{ background: 'var(--c-white)', border: '1.5px solid var(--c-border)', borderRadius: '14px', padding: '20px', display: 'flex', alignItems: 'flex-start', gap: '14px', transition: 'border-color 0.2s' }} className="hover:border-[var(--c-saffron-bd)]">
              <div style={{ width: '44px', height: '44px', minWidth: '44px', background: 'var(--c-saffron-bg)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={20} color="var(--c-saffron)" />
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-poppins)', fontSize: '13px', fontWeight: 600, color: 'var(--c-text)', marginBottom: '4px' }}>
                  {item.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-poppins)', fontSize: '12px', color: 'var(--c-text-3)', lineHeight: 1.55 }}>
                  {item.desc}
                </p>
              </div>
            </div>
          )
        })}

      </div>
    </section>
  )
}