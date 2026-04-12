'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, ShoppingBag, Heart, Menu } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { useWishlist } from '@/context/WishlistContext'
import { motion, AnimatePresence } from 'framer-motion'

interface NavbarProps {
  onOpenMegaMenu?: () => void
  onOpenCart?: () => void
  onOpenSearch?: () => void
}

export default function Navbar({ onOpenMegaMenu, onOpenCart, onOpenSearch }: NavbarProps) {
  const { cartCount } = useCart()
  const { wishlistCount } = useWishlist()
  
  const [scrollY, setScrollY] = useState(0)
  const [direction, setDirection] = useState<'up' | 'down'>('up')

  // Scroll tracking logic
  useEffect(() => {
    let lastY = window.scrollY
    const handleScroll = () => {
      const y = window.scrollY
      setScrollY(y)
      if (y > lastY && y > 100) setDirection('down')
      if (y < lastY) setDirection('up')
      lastY = y
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Deriving 3 States
  const isState0 = scrollY === 0
  const isState1 = scrollY > 0 && scrollY < 200
  const isState2 = scrollY >= 200

  // Auto-hide when scrolling down heavily in State 2
  const isHidden = isState2 && direction === 'down'

  const navLinks = [
    { label: 'iPhones', href: '/shop?brand=apple' },
    { label: 'Samsung', href: '/shop?brand=samsung' },
    { label: 'Deals', href: '/shop?deals=true' },
    { label: 'All Phones', href: '/shop' },
  ]

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-[100] h-[68px] transition-all duration-300 ease-out ${
          isHidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          isState0 
            ? 'bg-transparent border-transparent' 
            : isState1 
              ? 'bg-white/80 backdrop-blur-[20px] border-b border-lm-border/40 shadow-[0_4px_20px_rgba(0,0,0,0.06)]'
              : 'bg-white/97 border-b border-lm-border shadow-sm'
        }`}
      >
        <div className="max-w-content mx-auto px-6 h-full flex items-center gap-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            {isState0 ? (
              <span className="font-display font-bold text-[24px] text-white">Lucky</span>
            ) : (
              <span className="font-display font-bold text-[22px] tracking-[-0.5px]">
                <span className="text-lm-ink">Lucky</span>
                <span className="text-lm-accent">Mobile</span>
              </span>
            )}
          </Link>

          {/* Browse Button */}
          <button
            onClick={onOpenMegaMenu}
            className={`hidden lg:flex flex-shrink-0 items-center gap-2 rounded-[8px] px-4 py-2 text-[13px] font-semibold transition-all duration-150 ${
              isState0
                ? 'bg-white/10 text-white hover:bg-white/20'
                : 'bg-lm-surface/90 text-lm-ink hover:bg-lm-border'
            }`}
          >
            <Menu size={15} />
            Browse
          </button>

          {/* Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-[13px] font-medium px-4 py-2 rounded-full transition-colors ${
                  isState0
                    ? 'text-white/60 hover:text-white hover:bg-white/10'
                    : 'text-lm-ink hover:bg-lm-surface'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Search Trigger (Expands intelligently) */}
          <div className="flex-1 max-w-[480px] hidden md:block mx-auto">
            <AnimatePresence>
              {(!isState0 || scrollY > 0) && (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: '100%', opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="flex justify-end"
                >
                  <button
                    onClick={onOpenSearch}
                    className="w-full flex items-center gap-2 rounded-[10px] px-4 h-[40px] bg-lm-surface border border-lm-border hover:border-lm-ink transition-all group"
                  >
                    <Search size={15} className="text-lm-muted group-hover:text-lm-ink" />
                    <span className="font-body text-[14px] text-lm-muted/70 flex-1 text-left">Search phones...</span>
                    <span className="bg-white border border-lm-border rounded px-1.5 text-[10px] text-lm-muted font-bold">⌘K</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex-1 md:hidden" /> {/* spacer on mobile */}

          {/* Right Group */}
          <div className="flex items-center gap-2 ml-auto">
            {/* WhatsApp Icon Only on State 0, Pill otherwise */}
            <a
              href="https://wa.me/94771943443"
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:flex items-center justify-center transition-all duration-200 ${
                isState0
                  ? 'w-10 h-10 rounded-full bg-white/15 text-white hover:bg-white/25'
                  : 'gap-1.5 bg-[#E8F5E9] text-[#1B5E20] rounded-[8px] px-3 py-[6px] text-[12px] font-bold hover:bg-[#C8E6C9]'
              }`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              {!isState0 && <span>WhatsApp</span>}
            </a>

            {/* Wishlist */}
            <Link
              href="/profile?tab=wishlist"
              className={`hidden sm:flex relative w-10 h-10 rounded-[8px] items-center justify-center transition-all duration-150 ${
                isState0
                  ? 'text-white/70 hover:text-white hover:bg-white/10'
                  : 'text-lm-ink border border-lm-border hover:border-lm-ink'
              }`}
            >
              <Heart size={18} />
            </Link>

            {/* Cart */}
            <button
              onClick={onOpenCart}
              className={`relative rounded-[8px] h-10 flex items-center justify-center transition-colors ${
                isState0
                  ? 'w-10 text-white/70 hover:text-white hover:bg-white/10'
                  : 'bg-lm-ink text-white px-4 gap-2 hover:bg-lm-ink/85 w-auto'
              }`}
            >
              <ShoppingBag size={16} />
              {!isState0 && <span className="text-[13px] font-bold hidden sm:inline">Cart</span>}
              
              {/* Only show badge in State 1/2 as per prompt "icon-only, no count badge visible in State 0" */}
              {!isState0 && cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-lm-accent text-white text-[9px] font-black w-[18px] h-[18px] rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
