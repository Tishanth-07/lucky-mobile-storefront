'use client'
import Link from 'next/link'
import { ShoppingBag, Trash2, ArrowLeft } from 'lucide-react'
import { useCart } from '@/context/CartContext'

export default function CartPage() {
  const { cart, removeFromCart, updateQty, cartTotal, cartCount } = useCart()

  const deliveryFee = cartTotal >= 30000 ? 0 : 500
  const total = cartTotal + deliveryFee
  const monthly = Math.round(total / 12)

  const whatsappMsg = encodeURIComponent(
    `Hi Lucky Mobile, I want to order:\n${cart.map(i => `${i.name} ${i.selectedVariant.storage || ''} × ${i.qty}`).join('\n')}\n\nTotal: Rs. ${total.toLocaleString()}`
  )

  if (cart.length === 0) {
    return (
      <div className="max-w-content mx-auto px-6 py-20 text-center">
        <ShoppingBag size={48} className="text-lm-border mx-auto mb-4" />
        <h1 className="font-display font-bold text-[28px] text-lm-ink mb-2">Your cart is empty</h1>
        <p className="text-lm-muted text-[15px] mb-6">Start shopping to add items to your cart</p>
        <Link
          href="/shop"
          className="inline-block bg-lm-ink text-lm-white px-8 py-3 rounded-btn font-bold text-[14px] hover:bg-lm-ink/85 transition-colors"
        >
          Browse Products
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-content mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link href="/shop" className="text-lm-muted hover:text-lm-ink transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="font-display font-bold text-[36px] tracking-[-1px] text-lm-ink">
          Shopping Cart
        </h1>
        <span className="text-lm-muted text-[14px]">({cartCount} items)</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 flex flex-col gap-3">
          {cart.map((item, idx) => {
            const itemColor = item.colorOptions[0]
            return (
              <div
                key={`${item.id}-${idx}`}
                className="bg-white rounded-[12px] border border-lm-border p-4 flex gap-4"
              >
                <div
                  className="w-20 h-20 rounded-[10px] flex-shrink-0 flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${itemColor?.hex || '#ccc'}30, ${itemColor?.hex || '#ccc'}15)`,
                  }}
                >
                  <div
                    className="w-8 h-16 rounded-[8px]"
                    style={{ background: itemColor?.hex || '#ccc' }}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <span className="text-[11px] font-black uppercase tracking-[0.06em] text-lm-muted">
                    {item.brand}
                  </span>
                  <h3 className="font-body font-semibold text-[14px] text-lm-ink">{item.name}</h3>
                  <p className="text-[12px] text-lm-muted mt-0.5">
                    {[item.selectedVariant.storage, item.selectedVariant.color, item.selectedVariant.region].filter(Boolean).join(' · ')}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <div>
                      <span className="font-mono font-bold text-[16px] text-lm-ink">
                        Rs. {(item.price * item.qty).toLocaleString()}
                      </span>
                      <p className="text-[11px] text-lm-muted">
                        Rs. {Math.round(item.price * item.qty / 12).toLocaleString()}/mo × 12
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-lm-border rounded-[8px] overflow-hidden">
                        <button
                          onClick={() => updateQty(item.id, item.qty - 1, item.selectedVariant)}
                          className="w-8 h-8 bg-lm-surface hover:bg-lm-border text-lm-ink flex items-center justify-center transition-colors"
                        >
                          −
                        </button>
                        <span className="w-8 h-8 flex items-center justify-center font-mono font-bold text-[12px]">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, item.qty + 1, item.selectedVariant)}
                          className="w-8 h-8 bg-lm-surface hover:bg-lm-border text-lm-ink flex items-center justify-center transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id, item.selectedVariant)}
                        className="text-lm-muted hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Order Summary */}
        <div>
          <div className="bg-white rounded-[16px] border border-lm-border p-5 sticky top-[90px]">
            <h2 className="font-display font-bold text-[18px] text-lm-ink mb-5">Order Summary</h2>

            <div className="space-y-0">
              <div className="flex justify-between py-2.5 border-b border-lm-border text-[13px]">
                <span className="text-lm-muted">Subtotal ({cartCount} items)</span>
                <span className="text-lm-ink font-medium">Rs. {cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2.5 border-b border-lm-border text-[13px]">
                <span className="text-lm-muted">Delivery</span>
                <span className={deliveryFee === 0 ? 'text-lm-success font-medium' : 'text-lm-ink font-medium'}>
                  {deliveryFee === 0 ? 'Free' : `Rs. ${deliveryFee}`}
                </span>
              </div>
            </div>

            <div className="flex justify-between py-3 border-t-[2px] border-lm-ink mt-2">
              <span className="font-bold text-[15px]">Total</span>
              <span className="font-mono font-bold text-[18px]">Rs. {total.toLocaleString()}</span>
            </div>

            <div className="bg-lm-surface rounded-[10px] p-3 mt-3">
              <p className="text-[13px] text-lm-muted">
                Pay monthly: <span className="font-mono font-bold text-lm-ink">Rs. {monthly.toLocaleString()}</span>/month × 12 · 0% interest
              </p>
            </div>

            <Link
              href="/checkout"
              className="block w-full mt-4 py-[15px] bg-lm-ink text-lm-white rounded-btn font-bold text-[15px] text-center hover:bg-lm-ink/85 transition-colors"
            >
              Proceed to Checkout →
            </Link>

            <a
              href={`https://wa.me/94771943443?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full mt-2 py-[12px] bg-lm-green text-white rounded-btn font-bold text-[14px] text-center hover:bg-lm-green/90 transition-colors"
            >
              Order via WhatsApp →
            </a>

            <div className="flex flex-wrap gap-1.5 justify-center mt-4">
              {['VISA', 'MC', 'AMEX', 'LANKA QR', 'CoD'].map(p => (
                <span key={p} className="text-[9px] font-bold border border-lm-border rounded-[3px] px-2 py-0.5 text-lm-muted">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}