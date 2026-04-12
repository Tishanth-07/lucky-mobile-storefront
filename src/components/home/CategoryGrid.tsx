'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '@/lib/animations'

const categories = [
  { icon: '📱', label: 'Smartphones', count: '120+ products', href: '/shop?category=smartphones' },
  { icon: '⌚', label: 'Smart Watches', count: '18+ products', href: '/shop?category=wearables' },
  { icon: '🎧', label: 'TWS & Earbuds', count: '30+ products', href: '/shop?category=audio' },
  { icon: '🔊', label: 'Speakers', count: '22+ products', href: '/shop?category=speakers' },
  { icon: '5G', label: '5G Phones', count: '45+ phones', href: '/shop?5g=true', isText: true },
  { icon: '₨', label: 'Under Rs. 50k', count: 'Budget picks', href: '/shop?maxPrice=50000', isText: true },
  { icon: '🔌', label: 'Accessories', count: '80+ products', href: '/shop?category=accessories' },
  { icon: '⬜', label: 'Tablets', count: '12+ products', href: '/shop?category=tablets' },
]

export default function CategoryGrid() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-content mx-auto px-6">
        {/* Header */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="text-lm-muted text-[11px] font-black uppercase tracking-[0.1em] block mb-2">
              Browse by category
            </span>
            <h2 className="font-display font-bold text-[36px] tracking-[-1px] text-lm-ink">
              What are you looking for?
            </h2>
          </div>
          <Link href="/shop" className="text-[13px] font-semibold text-lm-ink border-b border-lm-ink pb-0.5 hidden sm:inline-block hover:text-lm-ink hover:border-lm-accent transition-colors">
            View all products →
          </Link>
        </div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3"
        >
          {categories.map(cat => (
            <motion.div key={cat.label} variants={fadeInUp}>
              <Link href={cat.href}>
                <motion.div
                  className="bg-lm-surface rounded-xl p-7 cursor-pointer group transition-all duration-250"
                  whileHover={{
                    backgroundColor: '#0E0E0E',
                    y: -4,
                    boxShadow: '0 16px 40px rgba(0,0,0,0.09)',
                  }}
                >
                  <div className="h-10 flex items-center">
                    {cat.isText ? (
                      <span className="font-display font-black text-[32px] text-lm-ink group-hover:text-lm-white transition-colors duration-250">
                        {cat.icon}
                      </span>
                    ) : (
                      <span className="text-[32px]">{cat.icon}</span>
                    )}
                  </div>
                  <h3 className="font-display text-[16px] font-semibold mt-3 mb-1 text-lm-ink group-hover:text-lm-white transition-colors duration-250">
                    {cat.label}
                  </h3>
                  <p className="font-body text-[12px] text-lm-muted group-hover:text-white/45 transition-colors duration-250">
                    {cat.count}
                  </p>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}