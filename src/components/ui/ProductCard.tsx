// FILE: components/ui/ProductCard.tsx
'use client'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingCart } from 'lucide-react'
import { useWishlist } from '@/context/WishlistContext'
import { useCart } from '@/context/CartContext'
import { useToast } from '@/components/ui/ToastProvider'
import { Product } from '@/types'

interface Props {
  product: Product
}

export default function ProductCard({ product }: Props) {
  const { isWishlisted, toggleWishlist } = useWishlist()
  const { addToCart } = useCart()
  const { showToast } = useToast()

  const saved = isWishlisted(product.id)
  const hasDiscount = product.originalPrice > product.price
  const discountPercent = hasDiscount
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product.id)
  }

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, 1, {})
    showToast('Added to cart', 'success')
  }

  return (
    <Link 
      href={`/product/${product.id}`}
      style={{
        background: 'var(--c-white)',
        border: '1.5px solid var(--c-border)',
        borderRadius: '14px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        textDecoration: 'none',
        transition: 'border-color 0.2s'
      }}
      className="hover:border-[var(--c-border-2)]"
    >
      {/* IMAGE AREA */}
      <div style={{ position: 'relative', background: 'var(--c-bg)', aspectRatio: '1', padding: '20px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        
        <Image 
          src={product.image} 
          alt={product.name} 
          width={240} 
          height={240} 
          unoptimized
          style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
        />

        {/* BADGES */}
        {hasDiscount && (
          <div style={{ position: 'absolute', top: '10px', left: '10px', zIndex: 10, background: 'var(--c-red)', color: '#fff', fontFamily: 'var(--font-poppins)', fontSize: '10px', fontWeight: 700, padding: '3px 8px', borderRadius: '4px' }}>
            -{discountPercent}%
          </div>
        )}

        {product.isNew && !hasDiscount && (
          <div style={{ position: 'absolute', top: '10px', right: '10px', zIndex: 10, background: 'var(--c-midnight)', color: '#fff', fontFamily: 'var(--font-poppins)', fontSize: '10px', fontWeight: 700, padding: '3px 8px', borderRadius: '4px' }}>
            New
          </div>
        )}

        {/* WISHLIST HEART */}
        <button
          onClick={handleWishlist}
          style={{
            position: 'absolute',
            top: (product.isNew && !hasDiscount) ? '36px' : '10px',
            right: '10px',
            zIndex: 10,
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            background: saved ? 'var(--c-red)' : 'rgba(255,255,255,0.90)',
            border: saved ? 'none' : '1px solid var(--c-border)',
            transition: 'all 0.2s'
          }}
        >
          <Heart size={14} color={saved ? '#fff' : 'var(--c-text-3)'} fill={saved ? '#fff' : 'none'} />
        </button>

      </div>

      {/* CARD BODY */}
      <div style={{ padding: '14px 16px 16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <span style={{ fontFamily: 'var(--font-poppins)', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--c-saffron)', marginBottom: '4px' }}>
          {product.brand}
        </span>
        
        <h3 className="line-clamp-2" style={{ fontFamily: 'var(--font-poppins)', fontSize: '14px', fontWeight: 500, color: 'var(--c-text)', lineHeight: 1.4, marginBottom: '8px' }}>
          {product.name}
        </h3>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '10px' }}>
          <span style={{ fontSize: '12px', color: 'var(--c-saffron)' }}>
            {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}
          </span>
          <span style={{ fontFamily: 'var(--font-poppins)', fontSize: '11px', color: 'var(--c-text-3)' }}>
            ({product.reviews})
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '12px' }}>
          <span style={{ fontFamily: 'var(--font-poppins)', fontSize: '20px', fontWeight: 700, color: 'var(--c-text)' }}>
            Rs. {product.price.toLocaleString()}
          </span>
          {hasDiscount && (
            <span style={{ fontFamily: 'var(--font-poppins)', fontSize: '13px', textDecoration: 'line-through', color: 'var(--c-text-3)' }}>
              Rs. {product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <button 
          onClick={handleBuyNow}
          style={{ width: '100%', height: '42px', background: 'var(--c-midnight)', color: '#fff', fontFamily: 'var(--font-poppins)', fontSize: '13px', fontWeight: 700, borderRadius: '8px', border: 'none', cursor: 'pointer', marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', transition: 'background-color 0.2s' }}
          className="hover:bg-[#1E1E38]"
        >
          <ShoppingCart size={14} /> Buy Now
        </button>
      </div>

    </Link>
  )
}