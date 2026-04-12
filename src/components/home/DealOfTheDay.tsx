'use client'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useCountdown } from '@/hooks/useCountdown'
import { products } from '@/data/products'

export default function DealOfTheDay() {
  const deal = useMemo(() => products.find(p => p.id === 4) || products[0], [])
  const endDate = useMemo(() => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), [])
  const { days, hours, minutes, seconds } = useCountdown(endDate)
  const color = deal.colorOptions[0]
  const saving = deal.originalPrice - deal.price

  return (
    <section className="bg-lm-surface py-20">
      <div className="max-w-content mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Side */}
          <div>
            <span className="text-lm-muted text-[11px] font-black uppercase tracking-[0.1em] block mb-4">
              Deal of the Day
            </span>
            <h2 className="font-display font-bold text-[40px] tracking-[-1.2px] text-lm-ink leading-[1.1] mb-4">
              {deal.name}
            </h2>
            <p className="font-body text-[15px] text-lm-muted leading-[1.7] mb-6">
              {deal.description}
            </p>

            {/* Countdown */}
            <p className="text-[12px] text-lm-muted font-medium mb-3">Sale ends in</p>
            <div className="flex gap-3 mb-8">
              {[
                { n: days, l: 'DAYS' },
                { n: hours, l: 'HRS' },
                { n: minutes, l: 'MIN' },
                { n: seconds, l: 'SEC' },
              ].map((item, i) => (
                <div key={item.l} className="flex items-center gap-3">
                  <div className="bg-lm-ink text-lm-white rounded-[10px] min-w-[52px] py-2 px-3 text-center">
                    <span className="font-mono font-bold text-[22px] block">{String(item.n).padStart(2, '0')}</span>
                    <span className="text-[9px] text-white/50 uppercase tracking-[0.08em]">{item.l}</span>
                  </div>
                  {i < 3 && <span className="text-[20px] text-lm-muted font-light">:</span>}
                </div>
              ))}
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-4 mb-6">
              <span className="font-mono font-bold text-[36px] text-lm-ink tracking-[-1px]">
                Rs. {deal.price.toLocaleString()}
              </span>
              <span className="font-mono text-[18px] text-lm-muted/60 line-through">
                Rs. {deal.originalPrice.toLocaleString()}
              </span>
              <span className="bg-lm-surface border border-lm-border text-lm-ink text-[12px] font-bold px-3 py-1 rounded-full">
                Save Rs. {saving.toLocaleString()}
              </span>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <Link
                href={`/product/${deal.id}`}
                className="bg-lm-ink text-lm-white px-7 py-[14px] rounded-btn font-body font-bold text-[14px] hover:bg-lm-ink/85 transition-all"
              >
                Get This Deal
              </Link>
              <Link
                href={`/product/${deal.id}`}
                className="border-[1.5px] border-lm-border text-lm-ink px-7 py-[14px] rounded-btn font-body font-semibold text-[14px] hover:border-lm-ink transition-all"
              >
                View Details →
              </Link>
            </div>
          </div>

          {/* Product Visual */}
          <div className="flex items-center justify-center relative">
            <div
              className="w-[280px] aspect-[9/19.5] rounded-[44px] relative"
              style={{
                background: `linear-gradient(160deg, ${color?.hex || '#3A3A3C'}cc, ${color?.hex || '#3A3A3C'})`,
                boxShadow: `0 40px 80px ${color?.hex || '#3A3A3C'}55, 0 0 0 8px ${color?.hex || '#3A3A3C'}22`,
              }}
            >
              <div className="absolute inset-3 rounded-[34px] bg-black/85" />
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[100px] h-7 bg-black rounded-[20px]" />
            </div>

            {/* Discount ribbon */}
            <div className="absolute top-4 right-4 bg-lm-accent text-white font-black text-[13px] px-8 py-1 rotate-[15deg] rounded-[4px]">
              -{deal.discount}% OFF
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
