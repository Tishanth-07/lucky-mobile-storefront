'use client'
import { useMemo } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { products } from '@/data/products'
import { fadeInUp, staggerContainer } from '@/lib/animations'

export default function DiscountSection() {
  const deals = useMemo(() => products.filter(p => p.discount >= 8).slice(0, 4), [])
  const featured = deals[0]
  const smallDeals = deals.slice(1)

  if (!featured) return null
  const featuredColor = featured.colorOptions[0]

  return (
    <section className="bg-lm-surface py-20">
      <div className="max-w-content mx-auto px-6">
        {/* Header */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="text-lm-muted text-[11px] font-black uppercase tracking-[0.1em] block mb-2">
              Limited Time Offers
            </span>
            <h2 className="font-display font-bold text-[36px] tracking-[-1px] text-lm-ink">
              Deals You Can&apos;t Miss
            </h2>
          </div>
          <Link href="/shop?deals=true" className="text-[13px] font-semibold text-lm-ink border-b border-lm-ink pb-0.5 hidden sm:inline-block hover:text-lm-ink hover:border-lm-accent transition-colors">
            View all deals →
          </Link>
        </div>

        {/* Asymmetric Layout */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-5"
        >
          {/* Large Featured Card */}
          <motion.div variants={fadeInUp}>
            <Link href={`/product/${featured.id}`}>
              <div className="bg-white rounded-[20px] p-6 shadow-card hover:shadow-hover transition-all duration-300 group cursor-pointer h-full">
                <div
                  className="aspect-square bg-lm-surface rounded-[16px] flex items-center justify-center mb-5 relative overflow-hidden"
                >
                  <div
                    className="w-[50%] aspect-[9/19.5] rounded-[32px] relative transition-all duration-500 group-hover:scale-105"
                    style={{
                      background: `linear-gradient(160deg, ${featuredColor?.hex || '#ccc'}cc, ${featuredColor?.hex || '#ccc'})`,
                      boxShadow: `0 30px 60px ${featuredColor?.hex || '#ccc'}44`,
                    }}
                  >
                    <div className="absolute inset-3 rounded-[26px] bg-black/85" />
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[80px] h-6 bg-black rounded-[16px]" />
                  </div>

                  {/* Discount Badge */}
                  <span className="absolute top-4 left-4 bg-lm-accent text-white text-[12px] font-black px-3 py-1 rounded-[6px]">
                    -{featured.discount}% OFF
                  </span>
                </div>

                <span className="text-[11px] font-black uppercase tracking-[0.06em] text-lm-muted">
                  {featured.brand}
                </span>
                <h3 className="font-display font-bold text-[20px] text-lm-ink mt-1 mb-2">
                  {featured.name}
                </h3>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono font-bold text-[24px] text-lm-ink">
                    Rs. {featured.price.toLocaleString()}
                  </span>
                  <span className="font-mono text-[14px] text-[#AAA] line-through">
                    Rs. {featured.originalPrice.toLocaleString()}
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Small Cards Stack */}
          <div className="flex flex-col gap-3">
            {smallDeals.map(deal => {
              const dealColor = deal.colorOptions[0]
              return (
                <motion.div key={deal.id} variants={fadeInUp}>
                  <Link href={`/product/${deal.id}`}>
                    <div className="bg-white rounded-[14px] p-4 flex gap-4 items-center shadow-card hover:shadow-hover transition-all duration-300 cursor-pointer group">
                      {/* Small product visual */}
                      <div
                        className="w-20 h-20 rounded-[10px] flex-shrink-0 flex items-center justify-center relative"
                        style={{
                          background: `linear-gradient(135deg, ${dealColor?.hex || '#ccc'}30, ${dealColor?.hex || '#ccc'}15)`,
                        }}
                      >
                        <div
                          className="w-8 h-16 rounded-[8px] group-hover:scale-110 transition-transform duration-300"
                          style={{ background: dealColor?.hex || '#ccc' }}
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-black uppercase tracking-[0.06em] text-lm-muted">
                          {deal.brand}
                        </span>
                        <h4 className="font-body font-semibold text-[14px] text-lm-ink truncate mt-0.5">
                          {deal.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="font-mono font-bold text-[15px] text-lm-ink">
                            Rs. {deal.price.toLocaleString()}
                          </span>
                          <span className="bg-[#FEF3E2] text-[#92400E] text-[10px] font-bold px-1.5 py-[1px] rounded-[4px]">
                            -{deal.discount}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}