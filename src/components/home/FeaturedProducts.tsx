// FILE: components/home/FeaturedProducts.tsx
'use client'
import { useState } from 'react'
import Link from 'next/link'
import ProductCard from '@/components/ui/ProductCard'
import { getFeatured, getNewArrivals as getNew } from '@/data/products'

export default function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState(0)
  const tabs = ['New Arrival', 'Bestseller', 'Featured Products']
  
  let currentProducts = []
  if (activeTab === 0) currentProducts = getNew().slice(0, 8)
  else if (activeTab === 1) currentProducts = getFeatured().slice(0, 8)
  else currentProducts = getFeatured().slice(0, 8)

  return (
    <section style={{ background: 'var(--c-bg)', padding: '64px 0' }}>
      <div className="lm-container">
        
        {/* Header row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 0, flexWrap: 'wrap', gap: '8px' }}>
          
          <div style={{ display: 'flex', gap: 0, borderBottom: '2px solid var(--c-border)' }}>
            {tabs.map((tab, i) => {
              const isActive = activeTab === i
              return (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(i)}
                  style={{
                    padding: '0 0 14px 0',
                    marginRight: '28px',
                    background: 'transparent',
                    border: 'none',
                    fontFamily: isActive ? 'var(--font-poppins)' : 'var(--font-poppins)',
                    fontSize: '14px',
                    fontWeight: isActive ? 700 : 400,
                    color: isActive ? 'var(--c-text)' : 'var(--c-text-3)',
                    cursor: 'pointer',
                    borderBottom: '2px solid transparent',
                    borderBottomColor: isActive ? 'var(--c-saffron)' : 'transparent',
                    position: 'relative',
                    bottom: '-2px'
                  }}
                >
                  {tab}
                </button>
              )
            })}
          </div>

          <Link href="/shop" style={{ fontFamily: 'var(--font-poppins)', fontSize: '13px', fontWeight: 600, color: 'var(--c-saffron)', display: 'flex', alignItems: 'center', gap: '4px', paddingBottom: '14px' }}>
            View All →
          </Link>

        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[14px] md:gap-[20px]" style={{ marginTop: '24px' }}>
          {currentProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {/* Bottom Button */}
        <div style={{ marginTop: '40px', textAlign: 'center' }}>
          <Link href="/shop" className="btn-primary" style={{ display: 'inline-flex', padding: '0 32px' }}>
            View All Products →
          </Link>
        </div>

      </div>
    </section>
  )
}