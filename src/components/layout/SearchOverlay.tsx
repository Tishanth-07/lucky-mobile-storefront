'use client'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, Clock, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { overlayFade, ease, staggerContainer, fadeInUp } from '@/lib/animations'

interface SearchOverlayProps {
  isOpen: boolean
  onClose: () => void
}

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      setTimeout(() => inputRef.current?.focus(), 100)
    } else {
      document.body.style.overflow = 'unset'
    }
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={overlayFade}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 bg-white/94 backdrop-blur-[6px] z-[500] overflow-y-auto"
        >
          <div className="max-w-[680px] mx-auto mt-[120px] px-6 pb-20">
            {/* Search Input */}
            <div className="relative mb-8">
              <div className="h-[64px] w-full bg-lm-surface rounded-[16px] px-6 flex items-center gap-4 border border-transparent focus-within:border-lm-ink transition-colors">
                <Search size={22} className="text-lm-muted" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search phones, brands, accessories..."
                  className="font-body text-[22px] text-lm-ink placeholder-lm-muted/50 bg-transparent flex-1 outline-none"
                />
                <button 
                  onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-lm-border text-lm-ink hover:bg-lm-ink hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Results / Suggestions Block */}
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {!query ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <motion.div variants={fadeInUp}>
                    <h3 className="text-[11px] font-black uppercase tracking-[0.1em] text-lm-muted mb-4">Trending Searches</h3>
                    <div className="flex flex-wrap gap-2">
                      {['iPhone 17 Pro Max', 'Samsung S26 Ultra', 'Under Rs. 50k', 'AirPods', 'Redmi 13C'].map(item => (
                        <button 
                          key={item}
                          onClick={() => setQuery(item)}
                          className="bg-lm-surface px-4 py-2 rounded-full text-[13px] font-medium text-lm-ink hover:bg-lm-border transition-colors animate-subtle-lift"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                  
                  <motion.div variants={fadeInUp}>
                    <h3 className="text-[11px] font-black uppercase tracking-[0.1em] text-lm-muted mb-4">Quick Links</h3>
                    <div className="flex flex-col gap-3">
                      <Link href="/shop?brand=apple" onClick={onClose} className="flex items-center gap-2 text-[14px] font-medium text-lm-ink group">
                        Browse all iPhones <ArrowRight size={14} className="text-lm-muted group-hover:text-lm-ink transition-colors group-hover:translate-x-1" />
                      </Link>
                      <Link href="/shop?deals=true" onClick={onClose} className="flex items-center gap-2 text-[14px] font-medium text-lm-ink group">
                        Flash Sale <ArrowRight size={14} className="text-lm-muted group-hover:text-lm-ink transition-colors group-hover:translate-x-1" />
                      </Link>
                      <Link href="/trade-in" onClick={onClose} className="flex items-center gap-2 text-[14px] font-medium text-lm-ink group">
                        Trade in your phone <ArrowRight size={14} className="text-lm-muted group-hover:text-lm-ink transition-colors group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </motion.div>
                </div>
              ) : (
                <div className="flex flex-col">
                  {/* Mock Autocomplete */}
                  <h3 className="text-[11px] font-black uppercase tracking-[0.1em] text-lm-muted mb-2">Results</h3>
                  {['iPhone 15 Pro Max', 'iPhone 13 128GB', 'iPhone 14 Plus'].filter(x => x.toLowerCase().includes(query.toLowerCase())).map((item, i) => (
                    <Link 
                      key={item} 
                      href={`/shop?search=${query}`} 
                      onClick={onClose}
                      className="flex items-center gap-3 py-3 border-b border-lm-border cursor-pointer hover:bg-lm-surface/50 transition-colors px-2 rounded-t-[4px]"
                    >
                      <Search size={14} className="text-lm-muted" />
                      <span className="font-semibold text-lm-ink text-[15px]">
                        {item.split(new RegExp(`(${query})`, 'i')).map((part, idx) => 
                          part.toLowerCase() === query.toLowerCase() 
                            ? <span key={idx} className="text-lm-accent">{part}</span>
                            : part
                        )}
                      </span>
                      <span className="ml-auto text-[11px] text-lm-muted border border-lm-border px-2 rounded-[4px]">Apple</span>
                    </Link>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
