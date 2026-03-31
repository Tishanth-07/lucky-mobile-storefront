// FILE: app/cart/page.tsx
'use client'
import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import CartItem from '@/components/cart/CartItem'
import OrderSummary from '@/components/cart/OrderSummary'
import Breadcrumb from '@/components/ui/Breadcrumb'

export default function CartPage() {
  const { cart } = useCart()

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0)
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0)

  return (
    <main className="flex-1 bg-bg py-12">
      <div className="lm-container">
          
          <Breadcrumb items={[
            { label: 'Home', href: '/' },
            { label: 'Shopping Cart' }
          ]} />

          <h1 className="font-poppins text-[28px] font-bold text-text mb-8">
            Shopping Cart
          </h1>

          {cart.length === 0 ? (
            <div className="bg-white border border-border rounded-md py-24 flex flex-col items-center justify-center text-center px-4">
              <div className="w-20 h-20 rounded-full bg-bg flex items-center justify-center mb-6">
                <ShoppingCart size={32} className="text-text-3" />
              </div>
              <p className="font-poppins text-[20px] font-bold text-text mb-2">
                Your cart is empty
              </p>
              <p className="font-poppins text-[15px] text-text-2 mb-8">
                Looks like you haven't added any products to your cart yet.
              </p>
              <Link href="/shop" className="btn-primary h-[52px] px-8 text-[15px]">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
              
              {/* Left Column: Cart Items */}
              <div className="flex-1 w-full space-y-4">
                {cart.map(item => (
                  <CartItem 
                    key={`${item.id}-${item.selectedVariant?.color}-${item.selectedVariant?.storage}-${item.selectedVariant?.ram}`} 
                    item={item} 
                  />
                ))}
              </div>

              {/* Right Column: Order Summary */}
              <div className="w-full lg:w-[380px] lg:sticky lg:top-24">
                <OrderSummary subtotal={subtotal} itemCount={itemCount} />
              </div>

            </div>
          )}
        </div>
      </main>
  )
}