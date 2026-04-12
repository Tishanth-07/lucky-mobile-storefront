'use client'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { products } from '@/data/products'
import ProductCard from '@/components/ui/ProductCard'
import { staggerContainer } from '@/lib/animations'

const tabs = ['All', 'Apple', 'Samsung', 'Xiaomi']

export default function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState('All')

  const filtered = useMemo(() => {
    const featured = products.filter(p => p.isFeatured)
    if (activeTab === 'All') return featured
    return featured.filter(p => p.brand === activeTab)
  }, [activeTab])

  return (
    <section className="bg-lm-bg py-20">
      <div className="max-w-content mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
          <div>
            <span className="text-lm-muted text-[11px] font-black uppercase tracking-[0.1em] block mb-2">
              Handpicked for you
            </span>
            <h2 className="font-display font-bold text-[36px] tracking-[-1px] text-lm-ink">
              New This Week
            </h2>
          </div>

          {/* Tab bar */}
          <div className="flex gap-0 border-b border-lm-border">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative pb-3 px-5 text-[14px] font-medium transition-colors ${
                  tab === activeTab
                    ? 'text-lm-ink'
                    : 'text-[#787570] hover:text-lm-ink'
                }`}
              >
                {tab}
                {tab === activeTab && (
                  <motion.div
                    layoutId="featured-tab-underline"
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-lm-ink rounded-full"
                    transition={{ type: 'spring', stiffness: 600, damping: 40 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Horizontal scroll */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="overflow-x-auto scroll-hide flex gap-4 pb-4 -mx-6 px-6"
        >
          {filtered.map(product => (
            <div key={product.id} className="min-w-[280px] max-w-[300px] flex-shrink-0">
              <ProductCard product={product} />
            </div>
          ))}
        </motion.div>

        <div className="text-center mt-8">
          <Link
            href="/shop"
            className="text-[13px] font-semibold text-lm-ink border-b border-lm-ink pb-0.5 hover:text-lm-ink hover:border-lm-accent transition-colors"
          >
            View all new arrivals →
          </Link>
        </div>
      </div>
    </section>
  )
}