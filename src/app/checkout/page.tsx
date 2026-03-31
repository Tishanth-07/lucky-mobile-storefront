'use client'
import { useState } from 'react'
import { CheckoutStep, ShippingInfo, PaymentMethod } from '@/types'
import StepProgress      from '@/components/checkout/StepProgress'
import ShippingForm      from '@/components/checkout/ShippingForm'
import PaymentForm       from '@/components/checkout/PaymentForm'
import OrderConfirmation from '@/components/checkout/OrderConfirmation'
import { useCart } from '@/context/CartContext'

export default function CheckoutPage() {
  const { clearCart } = useCart()
  const [step, setStep]             = useState<CheckoutStep>(1)
  const [shippingInfo, setShipping] = useState<ShippingInfo | null>(null)
  const [paymentMethod, setPayment] = useState<PaymentMethod>('card')

  return (
    <div className="lm-container py-10 pb-20">
      <StepProgress step={step} />

      {step === 1 && (
        <ShippingForm
          onComplete={info => { setShipping(info); setStep(2) }}
          initial={shippingInfo || undefined}
        />
      )}

      {step === 2 && (
        <PaymentForm
          method={paymentMethod}
          onChange={setPayment}
          onComplete={() => { setStep(3); clearCart() }}
          onBack={() => setStep(1)}
        />
      )}

      {step === 3 && (
        <OrderConfirmation paymentMethod={paymentMethod} />
      )}
    </div>
  )
}