'use client'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'
import { PaymentMethod } from '@/types'

interface Props { paymentMethod: PaymentMethod }

const labels: Record<PaymentMethod, string> = {
  cod: 'Cash on Delivery', bank: 'Bank Transfer', card: 'Credit Card',
}

export default function OrderConfirmation({ paymentMethod }: Props) {
  return (
    <div className="text-center py-10 max-w-[480px] mx-auto">
      {/* Success ring */}
      <div className="relative inline-flex items-center justify-center mb-6">
        <div
          className="absolute w-24 h-24 rounded-full"
          style={{ background: 'rgba(232,147,26,.10)' }}
        />
        <CheckCircle size={52} style={{ color: 'var(--c-saffron)', position: 'relative', zIndex: 1 }} />
      </div>

      <h2
        className="text-[26px] font-bold mb-2"
        style={{ fontFamily: 'var(--font-poppins), sans-serif', color: 'var(--c-text)' }}
      >
        Order Confirmed!
      </h2>
      <p className="text-[14px] mb-8" style={{ color: 'var(--c-text-2)' }}>
        Your order <strong>#LM-2025-8847</strong> has been placed successfully.
        We'll send a confirmation to your number shortly.
      </p>

      <div
        className="rounded-[12px] p-5 mb-8 text-left"
        style={{ background: 'var(--c-bg)', border: '1.5px solid var(--c-border)' }}
      >
        {[
          { label: 'Order Number',       value: 'LM-2025-8847' },
          { label: 'Estimated Delivery', value: '2–3 Business Days' },
          { label: 'Payment Method',     value: labels[paymentMethod] },
        ].map((row, i, arr) => (
          <div
            key={row.label}
            className="flex justify-between py-3 text-[14px]"
            style={{ borderBottom: i < arr.length - 1 ? '1px solid var(--c-border)' : 'none' }}
          >
            <span style={{ color: 'var(--c-text-2)' }}>{row.label}</span>
            <span style={{ color: 'var(--c-text)', fontWeight: 600 }}>{row.value}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-3 justify-center">
        <Link href="/" className="btn-dark" style={{ minWidth: 160, height: 52 }}>
          Continue Shopping
        </Link>
        <Link href="/profile" className="btn-outline" style={{ minWidth: 160, height: 52 }}>
          Track Order
        </Link>
      </div>
    </div>
  )
}