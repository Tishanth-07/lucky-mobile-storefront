// FILE: components/cart/OrderSummary.tsx
'use client'
import { useRouter } from 'next/navigation'

interface Props {
  subtotal: number
  itemCount: number
  isCheckout?: boolean
}

export default function OrderSummary({ subtotal, itemCount, isCheckout = false }: Props) {
  const router = useRouter()
  const shipping = subtotal > 0 ? 0 : 0 // Free shipping
  const total = subtotal + shipping

  return (
    <div className="bg-bg border border-border p-6 rounded-md">
      <h2 className="font-poppins text-[18px] font-bold text-text mb-6">Order Summary</h2>
      
      <div className="space-y-4 mb-6 pb-6 border-b border-border">
        <div className="flex justify-between items-center text-[14px] font-poppins">
          <span className="text-text-2">Items ({itemCount})</span>
          <span className="text-text font-medium">Rs. {subtotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-center text-[14px] font-poppins">
          <span className="text-text-2">Shipping</span>
          <span className="text-text font-medium text-green">Free</span>
        </div>
      </div>

      <div className="flex justify-between items-center mb-8">
        <span className="font-poppins text-[16px] font-bold text-text">Total</span>
        <span className="font-poppins text-[22px] font-bold text-text">Rs. {total.toLocaleString()}</span>
      </div>

      {!isCheckout && (
        <button 
          onClick={() => router.push('/checkout')}
          disabled={itemCount === 0}
          className="w-full h-[52px] bg-midnight hover:bg-[#1E1E38] text-white font-poppins text-[15px] font-bold rounded-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Proceed to Checkout
        </button>
      )}

      {/* Trust Badges */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {['VISA', 'MASTER', 'AMEX', 'PAYHERE'].map(badge => (
          <span key={badge} className="px-2 py-1 bg-white border border-border rounded font-poppins text-[10px] font-bold text-text-3">
            {badge}
          </span>
        ))}
      </div>
    </div>
  )
}