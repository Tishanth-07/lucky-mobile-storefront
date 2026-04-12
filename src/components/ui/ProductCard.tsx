'use client'
import { useState, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Heart, Star, GitCompareArrows, Eye } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Product } from '@/types'
import { useCart } from '@/context/CartContext'
import { useWishlist } from '@/context/WishlistContext'
import { useCompare } from '@/hooks/useCompare'
import { useToast } from '@/components/ui/ToastProvider'
import { fadeInUp, ease } from '@/lib/animations'

interface ProductCardProps {
  product: Product
  variant?: 'grid' | 'horizontal' | 'featured'
}

export default function ProductCard({ product, variant = 'grid' }: ProductCardProps) {
  const { addToCart } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()
  const { addToCompare, removeFromCompare, isInCompare } = useCompare()
  const { showToast } = useToast()
  const [activeColor, setActiveColor] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)

  const wishlisted = isWishlisted(product.id)
  const inCompare = isInCompare(product.id)
  const currentColor = product.colorOptions[activeColor] || product.colorOptions[0]
  const activeVariant = product.regionVariants[0]
  const displayPrice = activeVariant?.price || product.price
  const hasDiscount = product.originalPrice > displayPrice

  const handleAddToCart = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, 1, {
      color: currentColor?.name,
      region: activeVariant?.region,
      storage: product.storageOptions[0]?.gb?.toString(),
    })
    setAddedToCart(true)
    showToast({
      title: 'Added to cart',
      sub: `${product.name} · ${currentColor?.name || ''}`,
      type: 'cart',
      productColor: currentColor?.hex,
    })
    setTimeout(() => setAddedToCart(false), 2000)
  }, [addToCart, product, currentColor, activeVariant, showToast])

  const handleWishlist = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product.id)
    showToast({
      title: wishlisted ? 'Removed from wishlist' : 'Saved to wishlist',
      sub: product.name,
      type: wishlisted ? 'info' : 'wish',
    })
  }, [toggleWishlist, product, wishlisted, showToast])

  const handleCompare = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (inCompare) {
      removeFromCompare(product.id)
    } else {
      addToCompare(product.id)
      showToast({
        title: 'Added to compare',
        sub: product.name,
        type: 'info',
      })
    }
  }, [addToCompare, removeFromCompare, inCompare, product, showToast])

  // ── Horizontal Variant ──
  if (variant === 'horizontal') {
    return (
      <Link href={`/product/${product.id}`}>
        <motion.div
          variants={fadeInUp}
          className="flex gap-4 bg-white rounded-[12px] p-4 border border-lm-border hover:border-lm-ink/30 transition-all group cursor-pointer"
          whileHover={{ y: -2 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        >
          {/* Image */}
          <div className="w-20 h-20 rounded-[10px] flex-shrink-0 bg-lm-surface relative overflow-hidden">
            <Image
              src={product.images?.[0] || product.image}
              alt={product.name}
              fill
              className="object-contain p-2"
              sizes="80px"
            />
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-black uppercase tracking-[0.06em] text-lm-muted">{product.brand}</p>
            <p className="font-body font-semibold text-[14px] text-lm-ink truncate">{product.name}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="font-mono font-bold text-[16px] text-lm-ink">
                Rs. {displayPrice.toLocaleString()}
              </span>
              {hasDiscount && (
                <span className="text-[11px] font-bold text-lm-accent">-{product.discount}%</span>
              )}
            </div>
          </div>

          {/* Arrow hint */}
          <div className="flex items-center text-lm-muted group-hover:text-lm-ink transition-colors">
            <Eye size={18} />
          </div>
        </motion.div>
      </Link>
    )
  }

  // ── Grid Variant (Premium Flagship Card) ──
  return (
    <motion.div variants={fadeInUp}>
      <Link href={`/product/${product.id}`} data-cursor="card">
        <motion.div
          className="bg-white rounded-[14px] border border-lm-border overflow-hidden cursor-pointer group relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          style={{
            boxShadow: isHovered
              ? '0 16px 40px rgba(0,0,0,0.09), 0 0 0 1px rgba(14,14,14,0.08)'
              : '0 1px 4px rgba(0,0,0,0.04)',
          }}
        >
          {/* ── Image Area ── */}
          <div className="aspect-square bg-lm-surface/30 relative overflow-hidden">
            {/* Primary Image */}
            <div className="absolute inset-6 transition-all duration-500 ease-out opacity-100 group-hover:opacity-0 group-hover:scale-105">
              <Image
                src={product.images?.[0] || product.image || ''}
                alt={product.name}
                fill
                style={{ objectFit: 'contain' }}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                onLoad={() => setImgLoaded(true)}
                className={`transition-opacity duration-300 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
              />
            </div>

            {/* Secondary Image (Crossfade on Hover) */}
            <div className="absolute inset-6 transition-all duration-500 ease-out opacity-0 group-hover:opacity-100 group-hover:scale-100 scale-95">
              <Image
                src={product.images?.[1] || product.images?.[0] || product.image || ''}
                alt={`${product.name} alternate`}
                fill
                style={{ objectFit: 'contain' }}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            </div>

            {/* Badges (top-left) */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
              {product.badge && (
                <span
                  className={`text-[10px] font-black tracking-[0.04em] px-2.5 py-[3px] rounded-[5px] ${
                    product.badge === 'New'
                      ? 'bg-lm-ink text-white'
                      : product.badge === 'Hot'
                      ? 'bg-lm-accent text-white'
                      : 'bg-red-500 text-white'
                  }`}
                >
                  {product.badge}
                </span>
              )}
            </div>

            {/* Region Badge (top-right) */}
            {activeVariant && (
              <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-lm-ink text-[10px] font-bold px-2 py-[3px] rounded-[5px] z-10 border border-lm-border/50">
                {activeVariant.region}
              </span>
            )}

            {/* Quick Actions (slide in from right on hover) */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-3 bottom-3 flex flex-col gap-2 z-10"
                >
                  {/* Wishlist */}
                  <button
                    onClick={handleWishlist}
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-sm ${
                      wishlisted
                        ? 'bg-red-50 text-red-500 border border-red-100'
                        : 'bg-white/95 backdrop-blur-sm text-lm-ink border border-lm-border/50 hover:border-lm-ink'
                    }`}
                  >
                    <Heart size={15} className={wishlisted ? 'fill-current' : ''} />
                  </button>

                  {/* Compare */}
                  <button
                    onClick={handleCompare}
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-sm ${
                      inCompare
                        ? 'bg-lm-ink text-white'
                        : 'bg-white/95 backdrop-blur-sm text-lm-ink border border-lm-border/50 hover:border-lm-ink'
                    }`}
                  >
                    <GitCompareArrows size={15} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── Card Body ── */}
          <div className="px-4 pb-4 pt-3">
            {/* Brand + Rating Row */}
            <div className="flex justify-between items-center mb-1">
              <span className="text-[11px] font-black uppercase tracking-[0.06em] text-lm-muted">
                {product.brand}
              </span>
              <div className="flex items-center gap-0.5">
                <Star size={11} className="fill-amber-400 text-amber-400" />
                <span className="text-[11px] font-semibold text-lm-ink tabular-nums">
                  {product.rating}
                </span>
                <span className="text-[10px] text-lm-muted">
                  ({product.reviews})
                </span>
              </div>
            </div>

            {/* Product Name */}
            <h3 className="font-body text-[14px] font-semibold text-lm-ink leading-[1.3] mb-2 line-clamp-2 min-h-[36px]">
              {product.name}
            </h3>

            {/* Color Swatches */}
            {product.colorOptions.length > 1 && (
              <div className="flex gap-1.5 mb-2.5">
                {product.colorOptions.slice(0, 5).map((color, i) => (
                  <button
                    key={color.name}
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); setActiveColor(i) }}
                    className={`w-[16px] h-[16px] rounded-full transition-all duration-150 ${
                      i === activeColor
                        ? 'ring-2 ring-lm-ink ring-offset-2'
                        : 'ring-1 ring-lm-border hover:ring-lm-muted'
                    }`}
                    style={{ background: color.hex }}
                    title={color.name}
                  />
                ))}
                {product.colorOptions.length > 5 && (
                  <span className="text-[10px] text-lm-muted self-center ml-0.5">
                    +{product.colorOptions.length - 5}
                  </span>
                )}
              </div>
            )}

            {/* Price Row */}
            <div className="flex items-baseline gap-2 flex-wrap mb-0.5">
              <span className="font-mono font-bold text-[17px] text-lm-ink tracking-[-0.3px] tabular-nums">
                Rs. {displayPrice.toLocaleString()}
              </span>
              {hasDiscount && (
                <>
                  <span className="font-mono text-[12px] text-lm-muted/60 line-through tabular-nums">
                    Rs. {product.originalPrice.toLocaleString()}
                  </span>
                  <span className="bg-lm-accent/10 text-lm-accent text-[10px] font-bold px-1.5 py-[2px] rounded-[4px]">
                    -{product.discount}%
                  </span>
                </>
              )}
            </div>

            {/* EMI Line */}
            <p className="text-[11px] text-lm-muted mb-3 tabular-nums">
              or Rs. {Math.round(displayPrice / 12).toLocaleString()}/mo × 12
            </p>

            {/* CTA Button */}
            <button
              onClick={handleAddToCart}
              className={`w-full py-[9px] rounded-[8px] text-[13px] font-semibold transition-all duration-200 ${
                addedToCart
                  ? 'bg-[#E8F5E9] text-[#2E7D32] font-bold'
                  : isHovered
                  ? 'bg-lm-ink text-white'
                  : 'bg-lm-surface text-lm-ink hover:bg-lm-border'
              }`}
            >
              {addedToCart ? 'Added ✓' : isHovered ? 'Add to Cart →' : 'View Details'}
            </button>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}