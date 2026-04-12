'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ease } from '@/lib/animations'

const FEATURED_PHONES = [
  {
    id: 'iphone17promax',
    tabLabel: 'iPhone 17 Pro Max',
    headline: ['The phone', 'you dream of.'],
    name: 'iPhone 17 Pro Max',
    tagline: 'Available in 4 variants',
    slug: '/product/1',
    colors: [
      { name: 'Natural Titanium', hex: '#C0B9AA',
        image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=900&q=90' },
      { name: 'Black Titanium', hex: '#4A4A4A',
        image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=900&q=90' },
      { name: 'White Titanium', hex: '#E8E4DC',
        image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900&q=90' },
    ],
    basePrice: 382000,
    badge: 'JA Import',
  },
  {
    id: 'galaxys26ultra',
    tabLabel: 'Galaxy S26 Ultra',
    headline: ['Power meets', 'precision.'],
    name: 'Samsung Galaxy S26 Ultra',
    tagline: 'Local & import variants',
    slug: '/product/5',
    colors: [
      { name: 'Titanium Black', hex: '#2B2B2B',
        image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=900&q=90' },
      { name: 'Titanium White', hex: '#EFEFEF',
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&q=90' },
    ],
    basePrice: 352000,
    badge: 'Local Warranty',
  },
  {
    id: 'redmia5',
    tabLabel: 'Redmi A5',
    headline: ['Smart choice,', 'real price.'],
    name: 'Xiaomi Redmi A5',
    tagline: 'Best budget phone 2026',
    slug: '/product/3',
    colors: [
      { name: 'Midnight Black', hex: '#1a1a2e',
        image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=900&q=90' },
    ],
    basePrice: 29000,
    badge: 'Global',
  },
]

export default function HeroSection() {
  const [phoneIdx, setPhoneIdx] = useState(0)
  const [colorIdx, setColorIdx] = useState(0)

  const phone = FEATURED_PHONES[phoneIdx]
  const color = phone.colors[colorIdx]
  const emi = Math.round(phone.basePrice / 12)

  // Reset color when phone changes
  useEffect(() => { setColorIdx(0) }, [phoneIdx])

  // Auto-rotate phones every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setPhoneIdx(i => (i + 1) % FEATURED_PHONES.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="min-h-[100vh] flex items-center bg-lm-bg overflow-hidden relative">
      <div className="max-w-content mx-auto px-6 w-full py-20 pt-24 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-8 lg:gap-12 items-center">

          {/* LEFT — Text Content */}
          <div className="order-2 lg:order-1">
            {/* Brand Whisper */}
            <p className="text-[11px] font-body font-bold tracking-[0.12em] uppercase text-lm-muted mb-6">
              Lucky Mobile · Jaffna, Sri Lanka
            </p>

            {/* Editorial Headline */}
            <AnimatePresence mode="wait">
              <motion.h1
                key={phone.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: ease.out as number[] }}
                className="font-display font-bold text-[clamp(36px,5.5vw,72px)] tracking-[-2.5px] leading-[0.95] text-lm-ink mb-5 optical-left"
              >
                {phone.headline[0]}<br />{phone.headline[1]}
              </motion.h1>
            </AnimatePresence>

            {/* Phone Name + Tagline */}
            <AnimatePresence mode="wait">
              <motion.div
                key={phone.id + '-meta'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="mb-8"
              >
                <p className="font-body text-[16px] font-medium text-lm-ink mb-1">
                  {phone.name}
                </p>
                <p className="font-body text-[14px] text-lm-muted">
                  {phone.tagline}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Color Selector */}
            <div className="mb-8">
              <p className="text-[11px] font-body font-bold tracking-[0.08em] uppercase text-lm-muted mb-2.5">
                Color — <span className="text-lm-ink font-semibold normal-case">{color.name}</span>
              </p>
              <div className="flex gap-2.5">
                {phone.colors.map((c, i) => (
                  <button
                    key={c.hex}
                    onClick={() => setColorIdx(i)}
                    className={`w-7 h-7 rounded-full transition-all duration-150 ${
                      colorIdx === i
                        ? 'ring-2 ring-lm-ink ring-offset-2'
                        : 'ring-1 ring-lm-border hover:ring-lm-muted'
                    }`}
                    style={{ background: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Price Block */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${phone.id}-price`}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.2 }}
                className="mb-8"
              >
                <p className="font-mono font-bold text-[clamp(32px,4vw,42px)] tracking-[-1.5px] text-lm-ink leading-none mb-1.5 tabular-nums">
                  Rs. {phone.basePrice.toLocaleString()}
                </p>
                <p className="font-body text-[13px] text-lm-muted tabular-nums">
                  or Rs. {emi.toLocaleString()}/month × 12 · 0% interest
                </p>
              </motion.div>
            </AnimatePresence>

            {/* CTAs */}
            <div className="flex items-center gap-6 flex-wrap">
              <Link href={phone.slug}>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  className="bg-lm-ink text-lm-bg font-body font-bold text-[14px] px-8 py-[14px] rounded-[10px] hover:bg-lm-ink/90 transition-colors cursor-pointer"
                >
                  Buy Now
                </motion.button>
              </Link>

              <Link
                href={phone.slug}
                className="font-body text-[14px] font-medium text-lm-ink underline underline-offset-[3px] hover:text-lm-accent transition-colors"
              >
                View details →
              </Link>
            </div>

            {/* Trust Row */}
            <div className="flex gap-6 mt-10 flex-wrap">
              {['Genuine product', 'Same-day Jaffna', '7-day returns'].map(t => (
                <div key={t} className="flex items-center gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                    stroke="#0E0E0E" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span className="font-body text-[12px] text-lm-muted">{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Phone Image */}
          <div className="order-1 lg:order-2 relative min-h-[400px] lg:min-h-[540px]">

            {/* Floating Badge */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${phone.id}-badge`}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute top-4 lg:top-6 left-0 z-10 bg-white border border-lm-border rounded-[12px] px-4 py-2.5 shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
              >
                <p className="text-[11px] font-body font-bold tracking-[0.06em] uppercase text-lm-muted mb-0.5">
                  {phone.badge}
                </p>
                <p className="font-mono font-bold text-[18px] text-lm-ink tracking-[-0.5px] tabular-nums">
                  Rs. {phone.basePrice.toLocaleString()}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Phone Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${phone.id}-${colorIdx}`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4, ease: ease.out as number[] }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="relative w-[70%] lg:w-[80%] max-w-[320px] aspect-[1/2] drop-shadow-[0_32px_48px_rgba(0,0,0,0.14)]">
                  <Image
                    src={color.image}
                    alt={`${phone.name} in ${color.name}`}
                    fill
                    style={{ objectFit: 'contain' }}
                    priority
                    sizes="(max-width: 768px) 70vw, 320px"
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Phone Selector Tabs */}
            <div className="absolute bottom-0 left-0 right-0 flex gap-2 justify-center">
              {FEATURED_PHONES.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => setPhoneIdx(i)}
                  className={`px-3.5 py-1.5 rounded-full font-body text-[12px] font-medium cursor-pointer transition-all ${
                    phoneIdx === i
                      ? 'bg-lm-ink text-lm-bg border border-lm-ink'
                      : 'bg-white text-lm-muted border border-lm-border hover:border-lm-ink hover:text-lm-ink'
                  }`}
                >
                  {p.tabLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
