'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useCompare } from '@/hooks/useCompare'
import { products } from '@/data/products'
import Image from 'next/image'
import Link from 'next/link'
import { X, ArrowRight } from 'lucide-react'
import { useMemo } from 'react'

export default function CompareBar() {
  const { compareList, removeFromCompare, clearCompare } = useCompare()

  const compareItems = useMemo(
    () => compareList.map(id => products.find(p => p.id === id)).filter(Boolean),
    [compareList]
  )

  if (compareItems.length === 0) return null

  return (
    <div className="fixed bottom-0 lg:bottom-4 inset-x-0 z-[110] px-0 lg:px-6 pointer-events-none flex justify-center">
      <AnimatePresence>
        <motion.div
          initial={{ y: 200, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 200, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          className="pointer-events-auto bg-lm-ink text-white rounded-none lg:rounded-[16px] shadow-[0_16px_40px_rgba(0,0,0,0.2)] p-2 md:p-3 flex items-center gap-4 md:gap-6 max-w-content w-full"
        >
          {/* Left: Title */}
          <div className="hidden md:block px-3">
            <p className="font-display font-bold text-[14px] leading-tight">Compare<br/>Products</p>
            <p className="text-[11px] text-white/50">{compareItems.length}/4 selected</p>
          </div>

          {/* Middle: Items */}
          <div className="flex-1 flex gap-2 md:gap-3 overflow-x-auto scroll-hide">
            {compareItems.map(item => item && (
              <div key={item.id} className="relative w-[50px] h-[50px] md:w-[60px] md:h-[60px] bg-white rounded-[10px] flex-shrink-0 group">
                <Image src={item.images?.[0] || item.image} alt={item.name} fill className="object-contain p-1" sizes="60px" />
                <button
                  onClick={() => removeFromCompare(item.id)}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-white text-lm-ink flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
            
            {/* Empty Slots */}
            {Array.from({ length: Math.max(0, 4 - compareItems.length) }).map((_, i) => (
              <div key={`empty-${i}`} className="w-[50px] h-[50px] md:w-[60px] md:h-[60px] rounded-[10px] border border-dashed border-white/20 flex-shrink-0 flex items-center justify-center">
                <span className="text-white/20 text-[20px] font-light">+</span>
              </div>
            ))}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 flex-shrink-0 pr-2">
            <button 
              onClick={clearCompare}
              className="text-[12px] font-medium text-white/60 hover:text-white px-2 py-2 hidden sm:block"
            >
              Clear
            </button>
            <Link
              href="/compare"
              className={`bg-lm-accent text-white px-4 py-2.5 rounded-[10px] text-[13px] font-bold flex items-center gap-2 transition-all ${
                compareItems.length < 2 ? 'opacity-50 pointer-events-none grayscale' : 'hover:bg-lm-accent/90'
              }`}
            >
              Compare <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
