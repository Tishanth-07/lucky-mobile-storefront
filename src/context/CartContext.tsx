'use client'
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from 'react'
import { CartItem, CartContextType, Product } from '@/types'

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const stored = window.localStorage.getItem('lm_cart')
    if (stored) setCart(JSON.parse(stored) as CartItem[])
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem('lm_cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = useCallback(
    (
      product: Product,
      qty = 1,
      variant: CartItem['selectedVariant'] = {}
    ) => {
      setCart(prev => {
        const existing = prev.findIndex(
          item =>
            item.id === product.id &&
            JSON.stringify(item.selectedVariant) === JSON.stringify(variant)
        )
        if (existing > -1) {
          const updated = [...prev]
          updated[existing].qty = Math.min(updated[existing].qty + qty, 10)
          return updated
        }
        return [...prev, { ...product, qty, selectedVariant: variant }]
      })
    },
    []
  )

  const removeFromCart = useCallback(
    (productId: number, variant: CartItem['selectedVariant'] = {}) => {
      setCart(prev =>
        prev.filter(
          item =>
            !(
              item.id === productId &&
              JSON.stringify(item.selectedVariant) === JSON.stringify(variant)
            )
        )
      )
    },
    []
  )

  const updateQty = useCallback(
    (productId: number, qty: number, variant: CartItem['selectedVariant'] = {}) => {
      if (qty < 1) {
        removeFromCart(productId, variant)
        return
      }
      if (qty > 10) return
      setCart(prev =>
        prev.map(item =>
          item.id === productId &&
          JSON.stringify(item.selectedVariant) === JSON.stringify(variant)
            ? { ...item, qty }
            : item
        )
      )
    },
    [removeFromCart]
  )

  const clearCart = useCallback(() => setCart([]), [])

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
