'use client'
import { useState, useMemo, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Heart, ShieldCheck, AlertTriangle, Clock, Award, Share2, GitCompareArrows, ChevronLeft, ChevronRight } from 'lucide-react'
import { Product } from '@/types'
import { useCart } from '@/context/CartContext'
import { useWishlist } from '@/context/WishlistContext'
import { useCompare } from '@/hooks/useCompare'
import { useToast } from '@/components/ui/ToastProvider'
import { useArrivalEta } from '@/hooks/useArrivalEta'
import { priceUpdate, ease, staggerContainer, fadeInUp } from '@/lib/animations'
import { products } from '@/data/products'
import ProductCard from '@/components/ui/ProductCard'

interface ProductDetailProps {
  product: Product
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [variantIdx, setVariantIdx] = useState(0)
  const [storageIdx, setStorageIdx] = useState(0)
  const [colorIdx, setColorIdx] = useState(0)
  const [qty, setQty] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)
  const [activeTab, setActiveTab] = useState<'specs' | 'reviews' | 'delivery'>('specs')
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0)

  const { addToCart } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()
  const { addToCompare, isInCompare } = useCompare()
  const { showToast } = useToast()
  const { hoursLeft, minutesLeft, isAvailable } = useArrivalEta()

  const variant = product.regionVariants[variantIdx]
  const storage = product.storageOptions[storageIdx]
  const color = product.colorOptions[colorIdx]
  const basePrice = variant?.price || product.price
  const storageAdd = storage?.priceAdd || 0
  const price = basePrice + storageAdd
  const monthly = Math.round(price / product.emiMonths)
  const wishlisted = isWishlisted(product.id)
  const inCompare = isInCompare(product.id)

  const galleryImages = product.images?.length > 0 ? product.images : [product.image]

  const related = useMemo(
    () => products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4),
    [product]
  )

  const specEntries = Object.entries(product.specs).filter(([, v]) => v)

  const handleAddToCart = () => {
    addToCart(product, qty, {
      color: color?.name,
      region: variant?.region,
      storage: storage?.gb?.toString(),
    })
    setAddedToCart(true)
    showToast({
      title: 'Added to cart',
      sub: `${product.name} · ${storage?.gb || ''}GB · ${color?.name || ''}`,
      type: 'cart',
      productColor: color?.hex,
    })
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const whatsappMsg = encodeURIComponent(
    `Hi Lucky Mobile, I want to order: ${product.name} ${storage?.gb || ''}GB · ${color?.name} · ${variant?.region} · Price: Rs.${price.toLocaleString()}`
  )

  return (
    <div className="max-w-content mx-auto px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-[13px] text-lm-muted mb-8">
        <Link href="/" className="hover:text-lm-ink transition-colors">Home</Link>
        <span className="text-lm-border">/</span>
        <Link href="/shop" className="hover:text-lm-ink transition-colors">Shop</Link>
        <span className="text-lm-border">/</span>
        <Link href={`/shop?brand=${product.brand.toLowerCase()}`} className="hover:text-lm-ink transition-colors">{product.brand}</Link>
        <span className="text-lm-border">/</span>
        <span className="text-lm-ink font-medium truncate max-w-[200px]">{product.name}</span>
      </nav>

      {/* ── 70/30 Sticky Split Layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 mb-16">

        {/* LEFT — Gallery (scrolls) */}
        <div>
          {/* Main Image */}
          <div className="relative aspect-square bg-lm-surface rounded-[20px] overflow-hidden mb-3 group" data-cursor="image">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGalleryIdx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Image
                  src={galleryImages[activeGalleryIdx] || product.image}
                  alt={`${product.name} - image ${activeGalleryIdx + 1}`}
                  fill
                  className="object-contain p-8 lg:p-12"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  priority
                />
              </motion.div>
            </AnimatePresence>

            {/* Gallery Nav Arrows */}
            {galleryImages.length > 1 && (
              <>
                <button
                  onClick={() => setActiveGalleryIdx(i => i === 0 ? galleryImages.length - 1 : i - 1)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-white"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => setActiveGalleryIdx(i => i === galleryImages.length - 1 ? 0 : i + 1)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-white"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
              {product.badge && (
                <span className={`text-[10px] font-black tracking-[0.04em] px-2.5 py-[3px] rounded-[5px] ${
                  product.badge === 'New' ? 'bg-lm-ink text-white'
                  : product.badge === 'Hot' ? 'bg-lm-accent text-white'
                  : 'bg-red-500 text-white'
                }`}>
                  {product.badge}
                </span>
              )}
            </div>
          </div>

          {/* Thumbnail Strip */}
          <div className="flex gap-2 overflow-x-auto scroll-hide">
            {galleryImages.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveGalleryIdx(i)}
                className={`w-[72px] h-[72px] rounded-[10px] bg-lm-surface overflow-hidden flex-shrink-0 border-[2px] transition-all relative ${
                  i === activeGalleryIdx ? 'border-lm-ink' : 'border-transparent hover:border-lm-border'
                }`}
              >
                <Image 
                  src={img} 
                  alt={`${product.name} thumb ${i+1}`} 
                  fill 
                  className="object-contain p-2" 
                  sizes="72px" 
                />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT — Product Info (sticky on desktop) */}
        <div className="lg:sticky lg:top-[100px] lg:self-start">
          {/* Trust Badges Row */}
          <div className="flex gap-2 flex-wrap mb-3">
            <span className="text-[11px] font-black uppercase tracking-[0.08em] text-lm-muted">
              {product.brand}
            </span>
            {product.badge && (
              <span className={`text-[10px] font-bold rounded-[4px] px-2 py-[2px] ${
                product.badge === 'New' ? 'bg-lm-ink text-white' : 'bg-lm-accent text-white'
              }`}>
                {product.badge}
              </span>
            )}
            <span className="bg-[#E8F5E9] text-[#2E7D32] text-[10px] font-bold rounded-[4px] px-2 py-[2px] flex items-center gap-1">
              <ShieldCheck size={10} /> IMEI Verified
            </span>
          </div>

          {/* Name */}
          <h1 className="font-display font-bold text-[32px] lg:text-[36px] tracking-[-1.2px] leading-[1.05] text-lm-ink mb-3">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className={i < Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-lm-border'} />
              ))}
            </div>
            <span className="text-[13px] text-lm-muted">
              {product.rating} · {product.reviews} reviews
            </span>
            <span className="text-[13px] text-lm-muted">
              · {product.soldCount.toLocaleString()} sold
            </span>
          </div>

          {/* ── Variant/Grade Selector ── */}
          {product.regionVariants.length > 1 && (
            <div className="mb-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-lm-muted mb-2.5">
                Select variant
              </p>
              <div className="grid grid-cols-2 gap-2">
                {product.regionVariants.map((v, i) => (
                  <button
                    key={v.region}
                    onClick={() => setVariantIdx(i)}
                    className={`rounded-[10px] p-3 text-left cursor-pointer transition-all ${
                      i === variantIdx
                        ? 'border-[2px] border-lm-ink bg-lm-ink'
                        : 'border-[1.5px] border-lm-border bg-white hover:border-lm-ink'
                    }`}
                  >
                    <span className={`text-[12px] font-black block ${
                      i === variantIdx ? 'text-white' : 'text-lm-ink'
                    }`}>
                      {v.region}
                    </span>
                    <span className={`text-[11px] font-mono mt-1 block tabular-nums ${
                      i === variantIdx ? 'text-white/80' : 'text-lm-muted'
                    }`}>
                      Rs. {v.price.toLocaleString()}
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-2 bg-lm-surface rounded-[8px] px-3 py-2">
                <p className="text-[12px] text-lm-muted">
                  <span className="font-semibold text-lm-ink">{variant.label}:</span> {variant.description}
                </p>
              </div>
            </div>
          )}

          {/* ── Color Selector ── */}
          <div className="mb-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-lm-muted mb-2">
              Color — <span className="text-lm-ink font-bold">{color?.name}</span>
            </p>
            <div className="flex gap-2.5">
              {product.colorOptions.map((c, i) => (
                <button
                  key={c.name}
                  onClick={() => setColorIdx(i)}
                  className={`w-9 h-9 rounded-full transition-all duration-200 ${
                    i === colorIdx
                      ? 'ring-2 ring-lm-ink ring-offset-2'
                      : 'ring-1 ring-lm-border hover:ring-lm-muted'
                  }`}
                  style={{ background: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          {/* ── Storage Selector ── */}
          {product.storageOptions.length > 0 && (
            <div className="mb-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-lm-muted mb-2">Storage</p>
              <div className="flex gap-2 flex-wrap">
                {product.storageOptions.map((s, i) => (
                  <button
                    key={String(s.gb)}
                    onClick={() => setStorageIdx(i)}
                    className={`px-4 py-2 rounded-[8px] text-[13px] font-medium transition-all ${
                      i === storageIdx
                        ? 'bg-lm-ink text-white'
                        : 'bg-white border border-lm-border text-lm-muted hover:border-lm-ink hover:text-lm-ink'
                    }`}
                  >
                    {s.gb}GB
                    {s.priceAdd > 0 && (
                      <span className="text-[10px] opacity-70 ml-1">+Rs.{s.priceAdd.toLocaleString()}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── Animated Price Block ── */}
          <div className="bg-lm-surface rounded-[14px] p-4 mb-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={price}
                variants={priceUpdate}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <div className="flex items-baseline gap-3 flex-wrap">
                  <span className="font-mono font-bold text-[36px] tracking-[-1px] text-lm-ink tabular-nums">
                    Rs. {price.toLocaleString()}
                  </span>
                  {product.originalPrice > price && (
                    <>
                      <span className="font-mono text-[15px] text-lm-muted/50 line-through tabular-nums">
                        Rs. {product.originalPrice.toLocaleString()}
                      </span>
                      <span className="bg-[#F0EDE8] text-[#4a4845] text-[11px] font-bold px-2 py-[2px] rounded-[4px]">
                        -{product.discount}%
                      </span>
                    </>
                  )}
                </div>
                <p className="text-[13px] text-lm-muted mt-1 tabular-nums">
                  or Rs. {monthly.toLocaleString()}/mo × {product.emiMonths} · 0% interest
                </p>
                <p className="text-[11px] text-lm-muted/60 mt-0.5">
                  via Sampath · BOC · HNB · Commercial · People&apos;s · Seylan
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Arrival ETA */}
          {isAvailable && (
            <div className="flex items-center gap-2 bg-[#E8F5E9] border border-[#C8E6C9] rounded-[8px] px-3 py-2 mb-3">
              <Clock size={13} className="text-[#2E7D32]" />
              <span className="text-[12px] text-[#2E7D32] font-medium">
                Order in {hoursLeft}h {minutesLeft}m for same-day delivery in Jaffna
              </span>
            </div>
          )}

          {/* Low Stock */}
          {variant && variant.stock < 5 && (
            <div className="flex items-center gap-2 bg-[#FFF8E1] border border-[#FFE082] rounded-[8px] px-3 py-2 mb-3">
              <AlertTriangle size={13} className="text-[#92400E]" />
              <span className="text-[12px] text-[#92400E] font-semibold">
                Only {variant.stock} left in stock — order soon
              </span>
            </div>
          )}

          {/* Quantity */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[13px] font-medium text-lm-muted">Qty</span>
            <div className="flex items-center border border-lm-border rounded-[8px] overflow-hidden">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-10 h-10 bg-lm-surface hover:bg-lm-border text-lm-ink text-[16px] flex items-center justify-center transition-colors"
              >
                −
              </button>
              <span className="w-10 h-10 flex items-center justify-center font-mono font-bold text-[14px] tabular-nums">
                {qty}
              </span>
              <button
                onClick={() => setQty(Math.min(10, qty + 1))}
                className="w-10 h-10 bg-lm-surface hover:bg-lm-border text-lm-ink text-[16px] flex items-center justify-center transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* ── CTA Buttons ── */}
          <motion.button
            onClick={handleAddToCart}
            whileTap={{ scale: 0.98 }}
            className={`w-full py-[14px] rounded-[10px] font-bold text-[15px] transition-all duration-200 mb-3 ${
              addedToCart
                ? 'bg-[#E8F5E9] text-[#2E7D32]'
                : 'bg-lm-ink text-white hover:bg-lm-ink/85'
            }`}
          >
            {addedToCart ? 'Added to Cart ✓' : 'Add to Cart'}
          </motion.button>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <a
              href={`https://wa.me/94771943443?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="whatsapp"
              className="bg-[#25D366] text-white rounded-[10px] py-[12px] font-bold text-[13px] text-center flex items-center justify-center gap-2 hover:bg-[#22c55e] transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Order
            </a>
            <button
              onClick={() => {
                toggleWishlist(product.id)
                showToast({
                  title: wishlisted ? 'Removed from wishlist' : 'Saved to wishlist',
                  sub: product.name,
                  type: wishlisted ? 'info' : 'wish',
                })
              }}
              className={`rounded-[10px] py-[12px] font-semibold text-[13px] flex items-center justify-center gap-2 transition-all border-[1.5px] ${
                wishlisted
                  ? 'bg-red-50 border-red-100 text-red-500'
                  : 'border-lm-border text-lm-ink hover:border-lm-ink'
              }`}
            >
              <Heart size={14} className={wishlisted ? 'fill-current' : ''} />
              {wishlisted ? 'Wishlisted' : 'Wishlist'}
            </button>
          </div>

          {/* Quick Actions: Compare + Share */}
          <div className="flex gap-3 mb-5">
            <button
              onClick={() => {
                if (inCompare) return
                addToCompare(product.id)
                showToast({ title: 'Added to compare', sub: product.name, type: 'info' })
              }}
              className={`flex items-center gap-1.5 text-[12px] font-medium transition-colors ${
                inCompare ? 'text-lm-ink font-bold' : 'text-lm-muted hover:text-lm-ink'
              }`}
            >
              <GitCompareArrows size={14} />
              {inCompare ? 'In Compare' : 'Compare'}
            </button>
            <button
              onClick={() => {
                if (typeof navigator !== 'undefined' && navigator.share) {
                  navigator.share({ title: product.name, url: window.location.href })
                } else {
                  navigator.clipboard.writeText(window.location.href)
                  showToast({ title: 'Link copied!', type: 'success' })
                }
              }}
              className="flex items-center gap-1.5 text-[12px] font-medium text-lm-muted hover:text-lm-ink transition-colors"
            >
              <Share2 size={14} />
              Share
            </button>
          </div>

          {/* Trust Badges */}
          <div className="border-t border-lm-border pt-4 mb-5 flex gap-4 flex-wrap">
            {['🛡️ Genuine product', '↩️ 7-day returns', '📋 Warranty included'].map(badge => (
              <span key={badge} className="text-[12px] text-lm-muted font-medium">{badge}</span>
            ))}
          </div>

          {/* Price Match */}
          <div className="bg-[#E8F5E9] border border-[#C8E6C9] rounded-[10px] p-3 mb-4">
            <div className="flex items-center gap-2">
              <Award size={14} className="text-[#2E7D32]" />
              <span className="font-semibold text-[#2E7D32] text-[12px]">Price Match Guarantee</span>
            </div>
            <a href="https://wa.me/94771943443" className="text-[11px] text-[#2E7D32] mt-1 block hover:underline">
              Found it cheaper? WhatsApp us a screenshot →
            </a>
          </div>

          {/* Trade-In */}
          {product.tradeInEligible && (
            <div className="bg-[#FBF5E6] border border-[#DFC98B] rounded-[10px] p-3">
              <p className="font-bold text-[12px] text-[#92400E]">↩️ Trade in your old phone</p>
              <p className="text-[11px] text-[#B45309] mt-1">
                Your old phone could be worth Rs. 28,000+ — apply it toward this purchase →
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ── Specs / Reviews / Delivery Tabs ── */}
      <div className="border-t border-lm-border pt-8 mb-16">
        <div className="flex border-b border-lm-border mb-8 overflow-x-auto scroll-hide">
          {(['specs', 'reviews', 'delivery'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 px-6 font-body font-semibold text-[14px] transition-all whitespace-nowrap relative ${
                activeTab === tab
                  ? 'text-lm-ink'
                  : 'text-lm-muted hover:text-lm-ink'
              }`}
            >
              {tab === 'specs' ? 'Specifications' : tab === 'reviews' ? `Reviews (${product.reviews})` : 'Delivery & Warranty'}
              {activeTab === tab && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-lm-accent"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'specs' && (
            <motion.div
              key="specs"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0"
            >
              {specEntries.map(([key, value]) => (
                <div
                  key={key}
                  className="flex items-center gap-4 py-[12px] border-b border-lm-border/50 last:border-none"
                >
                  <span className="text-[13px] text-lm-muted min-w-[120px] flex-shrink-0 capitalize">{key}</span>
                  <span className="text-[13px] text-lm-ink font-medium">{value}</span>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'reviews' && (
            <motion.div
              key="reviews"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {/* Review summary */}
              <div>
                <p className="font-display font-bold text-[52px] text-lm-ink tabular-nums">{product.rating}</p>
                <div className="flex gap-0.5 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className={i < Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-lm-border'} />
                  ))}
                </div>
                <p className="text-lm-muted text-[13px] mb-4">Based on {product.reviews} reviews</p>

                {Object.entries(product.reviewSummary).filter(([, v]) => v > 0).map(([key, val]) => (
                  <div key={key} className="flex items-center gap-3 mb-1.5">
                    <span className="text-[12px] text-lm-muted min-w-[60px] capitalize">{key}</span>
                    <div className="flex-1 h-[4px] bg-lm-border rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-lm-accent rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(val / 5) * 100}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        viewport={{ once: true }}
                      />
                    </div>
                    <span className="font-mono text-[12px] font-medium text-lm-ink min-w-[28px] tabular-nums">{val}</span>
                  </div>
                ))}
              </div>

              {/* Reviews list */}
              <div className="md:col-span-2 divide-y divide-lm-border">
                {[
                  { name: 'Arun K.', text: 'Excellent quality and genuine product. Delivery was fast.', date: '3 days ago' },
                  { name: 'Priya S.', text: 'Best price in Sri Lanka. Very happy with my purchase.', date: '1 week ago' },
                  { name: 'Suresh T.', text: 'The variant was exactly as described. Great service from Lucky Mobile.', date: '2 weeks ago' },
                ].map((review, i) => (
                  <div key={i} className="py-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-lm-surface flex items-center justify-center font-display font-bold text-[13px]">
                          {review.name[0]}
                        </div>
                        <span className="font-medium text-[13px] text-lm-ink">{review.name}</span>
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, j) => (
                            <Star key={j} size={10} className="fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                      </div>
                      <span className="text-lm-muted text-[12px]">{review.date}</span>
                    </div>
                    <p className="text-[13px] text-lm-muted leading-[1.65] mt-2 measure-reading">{review.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'delivery' && (
            <motion.div
              key="delivery"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {[
                { title: 'Same-day Jaffna', body: 'Order before 5PM for same-day delivery within Jaffna. Free for orders above Rs. 30,000.' },
                { title: 'Island-wide Delivery', body: 'Delivery to anywhere in Sri Lanka within 2-4 business days. Rs. 500 flat rate.' },
                { title: 'Warranty Policy', body: `${product.brand} warranty applies. Duration varies by product and region variant. Walk-in service centers available.` },
                { title: 'Returns Policy', body: '7-day return policy for defective products. Item must be in original packaging with all accessories.' },
              ].map(card => (
                <div key={card.title} className="bg-lm-surface rounded-[12px] p-4">
                  <h4 className="font-semibold text-[14px] text-lm-ink mb-2">{card.title}</h4>
                  <p className="text-[13px] text-lm-muted leading-[1.65]">{card.body}</p>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Related Products ── */}
      {related.length > 0 && (
        <div className="mb-16">
          <h2 className="font-display font-bold text-[28px] tracking-[-0.8px] text-lm-ink mb-6">
            You may also like
          </h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {related.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </motion.div>
        </div>
      )}

      {/* ── Mobile Sticky Cart Button ── */}
      <div className="lg:hidden fixed bottom-[60px] inset-x-0 z-[90] bg-white/97 backdrop-blur-[8px] border-t border-lm-border px-4 py-3 flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <p className="font-mono font-bold text-[18px] text-lm-ink tabular-nums">
            Rs. {price.toLocaleString()}
          </p>
          <p className="text-[11px] text-lm-muted truncate">{product.name}</p>
        </div>
        <motion.button
          onClick={handleAddToCart}
          whileTap={{ scale: 0.97 }}
          className={`px-6 py-3 rounded-[10px] font-bold text-[14px] transition-all ${
            addedToCart
              ? 'bg-[#E8F5E9] text-[#2E7D32]'
              : 'bg-lm-ink text-white'
          }`}
        >
          {addedToCart ? 'Added ✓' : 'Add to Cart'}
        </motion.button>
      </div>
    </div>
  )
}
