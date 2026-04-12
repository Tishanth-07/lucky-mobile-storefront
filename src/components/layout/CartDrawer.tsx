'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Trash2, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { drawerSlideRight, overlayFade } from '@/lib/animations'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { cart, removeFromCart, updateQty, cartCount, cartTotal } = useCart()

  const whatsappMessage = cart
    .map(item => `${item.name} ${item.selectedVariant.storage || ''} × ${item.qty}`)
    .join('\n')

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200]">
          {/* Overlay */}
          <motion.div
            variants={overlayFade}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute inset-0 bg-black/45"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            variants={drawerSlideRight}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 h-screen w-[min(400px,95vw)] bg-white z-[201] flex flex-col shadow-drawer"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-lm-border flex justify-between items-center flex-shrink-0">
              <div>
                <h2 className="font-display font-bold text-[18px] text-lm-ink">Your Cart</h2>
                <span className="text-lm-muted text-[12px]">{cartCount} items</span>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-lm-surface flex items-center justify-center hover:bg-lm-border transition-colors"
              >
                <X size={16} className="text-lm-ink" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag size={40} className="text-lm-border mb-4" />
                  <p className="font-display font-semibold text-[16px] text-lm-ink mb-1">Your cart is empty</p>
                  <p className="text-[13px] text-lm-muted">Start shopping to add items</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {cart.map((item, idx) => (
                    <div
                      key={`${item.id}-${idx}`}
                      className="flex gap-3 bg-lm-surface rounded-[10px] p-3"
                    >
                      {/* Product visual */}
                      <div
                        className="w-16 h-16 rounded-[8px] flex-shrink-0 flex items-center justify-center"
                        style={{
                          background: `linear-gradient(135deg, ${item.colorOptions[0]?.hex || '#ccc'}40, ${item.colorOptions[0]?.hex || '#ccc'}20)`,
                        }}
                      >
                        <div
                          className="w-6 h-12 rounded-[6px]"
                          style={{ background: item.colorOptions[0]?.hex || '#ccc' }}
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-black uppercase tracking-[0.06em] text-lm-muted">
                          {item.brand}
                        </p>
                        <p className="font-body font-semibold text-[13px] text-lm-ink truncate">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-lm-muted mt-0.5">
                          {[item.selectedVariant.storage, item.selectedVariant.color, item.selectedVariant.region].filter(Boolean).join(' · ')}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="font-mono font-bold text-[14px] text-lm-ink">
                            Rs. {(item.price * item.qty).toLocaleString()}
                          </span>
                          <div className="flex items-center gap-0 border border-lm-border rounded-[6px] overflow-hidden">
                            <button
                              onClick={() => updateQty(item.id, item.qty - 1, item.selectedVariant)}
                              className="w-7 h-7 bg-lm-surface hover:bg-lm-border text-lm-ink text-[14px] flex items-center justify-center transition-colors"
                            >
                              −
                            </button>
                            <span className="w-7 h-7 flex items-center justify-center font-mono font-bold text-[12px]">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.id, item.qty + 1, item.selectedVariant)}
                              className="w-7 h-7 bg-lm-surface hover:bg-lm-border text-lm-ink text-[14px] flex items-center justify-center transition-colors"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => removeFromCart(item.id, item.selectedVariant)}
                        className="text-lm-muted hover:text-red-500 self-start mt-1 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="px-6 pt-4 pb-6 border-t border-lm-border flex-shrink-0">
                <div className="flex justify-between font-body font-semibold text-[15px] mb-1">
                  <span>Subtotal</span>
                  <span className="font-mono font-bold">Rs. {cartTotal.toLocaleString()}</span>
                </div>
                <p className="text-[12px] text-lm-muted mb-4">
                  or Rs. {Math.round(cartTotal / 12).toLocaleString()}/mo × 12 · 0% interest
                </p>

                <Link
                  href="/checkout"
                  onClick={onClose}
                  className="block w-full bg-lm-ink text-lm-white rounded-btn py-[14px] font-bold text-[14px] text-center hover:bg-lm-ink/85 transition-colors"
                >
                  Checkout →
                </Link>

                <a
                  href={`https://wa.me/94771943443?text=${encodeURIComponent(`Hi Lucky Mobile, I want to order:\n${whatsappMessage}\n\nTotal: Rs. ${cartTotal.toLocaleString()}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-lm-green text-white rounded-btn py-[12px] font-bold text-[13px] text-center mt-2 hover:bg-lm-green/90 transition-colors"
                >
                  Order via WhatsApp
                </a>

                <Link
                  href="/cart"
                  onClick={onClose}
                  className="block text-center text-lm-muted text-[13px] mt-3 hover:text-lm-ink transition-colors"
                >
                  View Full Cart
                </Link>

                <div className="flex flex-wrap gap-1.5 justify-center mt-4">
                  {['VISA', 'MC', 'AMEX', 'LANKA QR', 'CoD'].map(p => (
                    <span
                      key={p}
                      className="text-[9px] font-bold border border-lm-border rounded-[3px] px-2 py-0.5 text-lm-muted"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
