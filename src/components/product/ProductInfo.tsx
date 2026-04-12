// FILE: components/product/ProductInfo.tsx
'use client'
import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Heart, Truck, Package, ShieldCheck } from 'lucide-react'
import { Product, CartItem } from '@/types'
import { useCart } from '@/context/CartContext'
import { useWishlist } from '@/context/WishlistContext'
import { useToast } from '@/components/ui/ToastProvider'
import QuantityStepper from '@/components/ui/QuantityStepper'

interface Props { product: Product }

export default function ProductInfo({ product }: Props) {
  const router = useRouter()
  const { addToCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const { showToast } = useToast()
  const wishlisted = isWishlisted(product.id)
  
  const [qty, setQty] = useState(1)
  const defaultVariant = useMemo<CartItem['selectedVariant']>(() => ({
    storage: product.variants.storage?.[0],
    ram: product.variants.ram?.[0],
    color: product.variants.colors?.[0]
  }), [product.variants])
  
  const [selectedVariant, setSelectedVariant] = useState(defaultVariant)

  const handleAddToCart = () => {
    addToCart(product, qty, selectedVariant)
    showToast({
      title: 'Added to cart',
      sub: `${product.name} · ${selectedVariant.storage} · ${selectedVariant.color}`,
      type: 'cart',
    })
  }

  const handleWishlist = () => {
    toggleWishlist(product.id)
    showToast({
      title: wishlisted ? 'Removed from wishlist' : 'Added to wishlist',
      type: wishlisted ? 'info' : 'wish'
    })
  }

  const hasDiscount = product.originalPrice > product.price
  const emiAmount = Math.round(product.price / 12)

  const colorPalette = product.variants.colors?.length
    ? product.variants.colors
    : ['#1C1C1E', '#3D3D3D', '#C7B8A1', '#E8531A', '#C0C0C0']

  const colorHex: Record<string, string> = {
    'Black': '#1C1C1E', 'Deep Purple': '#4B3F72', 'Gold': '#C9A84C',
    'Silver': '#C0C0C0', 'Space Black': '#2C2C2E', 'Blue': '#1B4F8A',
    'Pink': '#F2A3B0', 'Midnight': '#1D1D2C', 'Starlight': '#FAF0E6',
    'Red': '#E02020', 'White': '#FAFAFA', 'Green': '#3E7B52', 'Natural': '#D4C5A9'
  }

  return (
    <div>
      <h1 className="font-poppins text-[28px] font-bold text-text mb-4 leading-tight tracking-tight">
        {product.name}
      </h1>

      <div className="flex items-baseline gap-4 mb-8">
        <span className="font-poppins text-[32px] font-bold text-text leading-none">
          Rs. {product.price.toLocaleString()}
        </span>
        {hasDiscount && (
          <span className="font-poppins text-[18px] text-text-3 font-medium line-through">
            Rs. {product.originalPrice.toLocaleString()}
          </span>
        )}
      </div>

      {colorPalette.length > 0 && (
        <div className="mb-6">
          <p className="font-poppins text-[11px] font-bold uppercase tracking-widest text-text-2 mb-3">
            Select Color
          </p>
          <div className="flex items-center gap-3">
            {colorPalette.map(col => {
              const hex = colorHex[col] || col
              const isActive = selectedVariant.color === col
              return (
                <button
                  key={col}
                  onClick={() => setSelectedVariant(p => ({ ...p, color: col }))}
                  className={`w-[26px] h-[26px] rounded-full transition-all border-2 ${isActive ? 'border-midnight scale-110 shadow-[0_0_0_2px_#fff,0_0_0_4px_var(--c-midnight)]' : 'border-border-2 hover:border-text-3'}`}
                  style={{ background: hex }}
                  aria-label={col}
                />
              )
            })}
          </div>
        </div>
      )}

      {product.variants.storage && product.variants.storage.length > 0 && (
        <div className="mb-8">
          <p className="font-poppins text-[11px] font-bold uppercase tracking-widest text-text-2 mb-3">
            Storage
          </p>
          <div className="flex flex-wrap gap-2">
            {product.variants.storage.map(opt => {
              const active = selectedVariant.storage === opt
              return (
                <button
                  key={opt}
                  onClick={() => setSelectedVariant(p => ({ ...p, storage: opt }))}
                  className={`px-5 py-2.5 font-poppins text-[13px] border rounded-sm transition-colors ${active ? 'bg-midnight text-white border-midnight font-bold' : 'bg-white text-text border-border hover:border-border-2'}`}
                >
                  {opt}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Spec Mini-Cards 2x2 Grid */}
      <div className="grid grid-cols-2 gap-3 mb-8">
        {[
          { label: 'Screen', value: product.specs?.display?.split(' ').slice(0, 2).join(' ') || '6.1"' },
          { label: 'Processor', value: product.specs?.chip?.split(' ').slice(0, 3).join(' ') || product.brand + ' chip' },
          { label: 'Cores', value: product.specs?.chip?.includes('6') ? '6 Core' : product.specs?.chip?.includes('8') ? '8 Core' : 'Hexa-core' },
          { label: 'Battery', value: product.specs?.battery?.split(' ').slice(0, 2).join(' ') || 'Standard' }
        ].map(spec => (
          <div key={spec.label} className="bg-bg border border-border rounded-sm p-3 flex flex-col justify-center">
            <span className="font-poppins text-[11px] font-bold uppercase tracking-widest text-text-3 mb-1">{spec.label}</span>
            <span className="font-poppins text-[14px] font-semibold text-text truncate">{spec.value}</span>
          </div>
        ))}
      </div>

      <p className="font-poppins text-[15px] text-text-2 leading-relaxed mb-8 line-clamp-3">
        {product.description}
      </p>

      <div className="mb-6">
        <p className="font-poppins text-[11px] font-bold uppercase tracking-widest text-text-2 mb-3">Quantity</p>
        <QuantityStepper value={qty} onChange={setQty} />
      </div>

      <div className="flex gap-4 mb-8">
        <button
          onClick={handleWishlist}
          className={`flex-1 h-[52px] flex items-center justify-center gap-2 font-poppins text-[14px] font-bold border rounded-sm transition-colors ${wishlisted ? 'border-red text-red bg-white' : 'border-border bg-white text-text hover:border-border-2'}`}
        >
          <Heart size={18} fill={wishlisted ? "currentColor" : "none"} />
          {wishlisted ? 'Saved' : 'Add to Wishlist'}
        </button>
        <button
          onClick={handleAddToCart}
          className="flex-1 h-[52px] bg-midnight hover:bg-[#1E1E38] text-white font-poppins text-[14px] font-bold rounded-sm transition-colors"
        >
          Add to Cart
        </button>
      </div>

      {/* Trust Row */}
      <div className="grid grid-cols-3 bg-bg border border-border rounded-sm divide-x divide-border mb-6">
        {[
          { icon: Truck, label: 'Free Delivery', sub: '1-2 day' },
          { icon: Package, label: 'In Stock', sub: 'Today' },
          { icon: ShieldCheck, label: 'Guaranteed', sub: '1 year' }
        ].map(t => {
          const Icon = t.icon
          return (
            <div key={t.label} className="flex flex-col items-center justify-center p-4 text-center">
              <Icon size={20} className="text-text-2 mb-2" />
              <span className="font-poppins text-[12px] font-bold text-text leading-tight">{t.label}</span>
              <span className="font-poppins text-[11px] text-text-3">{t.sub}</span>
            </div>
          )
        })}
      </div>

      {/* EMI Note */}
      <div className="bg-saffron-bg border border-saffron-bd rounded-sm p-3 text-center">
        <p className="font-poppins text-[13px] text-[#9A5A00] font-medium">
          From Rs. <span className="font-bold">{emiAmount.toLocaleString()}/month</span> with 12-month 0% installment
        </p>
      </div>

    </div>
  )
}