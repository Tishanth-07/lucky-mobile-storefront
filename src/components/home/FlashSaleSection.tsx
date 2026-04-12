'use client'
import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { products } from '@/data/products'
import ProductCard from '@/components/ui/ProductCard'
import { useCountdown } from '@/hooks/useCountdown'
import { staggerContainer } from '@/lib/animations'

export default function FlashSaleSection() {
  const dealProducts = useMemo(() => products.filter(p => p.discount >= 10), [])
  const endDate = useMemo(() => new Date(Date.now() + 12 * 60 * 60 * 1000), [])
  const { hours, minutes, seconds } = useCountdown(endDate)

  return (
    <section className="bg-white py-20">
      <div className="max-w-content mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse-dot" />
            <h2 className="font-display font-bold text-[28px] text-lm-ink tracking-[-0.8px]">
              Flash Sale
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[12px] text-lm-muted font-medium">Ends in</span>
            {[
              { n: hours, l: 'h' },
              { n: minutes, l: 'm' },
              { n: seconds, l: 's' },
            ].map((item, i) => (
              <span key={item.l} className="flex items-center gap-2">
                <span className="bg-lm-surface rounded-[8px] px-3 py-1.5 text-center min-w-[44px]">
                  <span className="font-mono font-bold text-[18px] text-lm-ink">
                    {String(item.n).padStart(2, '0')}
                  </span>
                  <span className="text-[9px] text-lm-muted ml-0.5">{item.l}</span>
                </span>
                {i < 2 && <span className="text-lm-muted">:</span>}
              </span>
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
          {dealProducts.map(product => (
            <div key={product.id} className="min-w-[260px] max-w-[280px] flex-shrink-0">
              <ProductCard product={product} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
