'use client'
import { useEffect, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import FilterSidebar, { FilterState } from '@/components/shop/FilterSidebar'
import ShopGrid   from '@/components/shop/ShopGrid'
import SortBar    from '@/components/shop/SortBar'
import Breadcrumb from '@/components/ui/Breadcrumb'
import { products } from '@/data/products'

const defaultFilters: FilterState = { brand: '', category: '', minPrice: 0, maxPrice: 0, sort: 'featured' }

import { Suspense } from 'react'

function ShopPageContent() {
  const searchParams = useSearchParams()
  const router       = useRouter()
  const [filters, setFilters]           = useState<FilterState>(defaultFilters)
  const [viewMode, setViewMode]         = useState<'grid' | 'list'>('grid')
  const [mobileSidebar, setMobileSidebar] = useState(false)
  const [currentPage, setCurrentPage]   = useState(1)

  const searchQuery = (searchParams.get('search') || '').toLowerCase()
  const saleOnly    = searchParams.get('sale') === 'true'

  useEffect(() => {
    const brand    = searchParams.get('brand')    || ''
    const category = searchParams.get('category') || ''
    setFilters(prev => ({ ...prev, brand, category }))
  }, [searchParams])

  const filtered = useMemo(() => {
    let r = [...products]
    if (searchQuery) r = r.filter(p =>
      [p.name, p.brand, p.category, p.subCategory].join(' ').toLowerCase().includes(searchQuery)
    )
    if (filters.brand)    r = r.filter(p => p.brand    === filters.brand)
    if (filters.category) r = r.filter(p => p.category === filters.category)
    if (saleOnly)         r = r.filter(p => p.originalPrice > p.price)
    if (filters.minPrice) r = r.filter(p => p.price >= filters.minPrice)
    if (filters.maxPrice) r = r.filter(p => p.price <= filters.maxPrice)
    switch (filters.sort) {
      case 'price-low':  r.sort((a, b) => a.price  - b.price);  break
      case 'price-high': r.sort((a, b) => b.price  - a.price);  break
      case 'rating':     r.sort((a, b) => b.rating - a.rating); break
      case 'new':        r.sort((a, b) => Number(b.isNew) - Number(a.isNew)); break
      default:           r.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured))
    }
    return r
  }, [filters, searchQuery, saleOnly])

  useEffect(() => { setCurrentPage(1) }, [filters, searchQuery, saleOnly])

  const perPage    = 9
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const paginated  = filtered.slice((currentPage - 1) * perPage, currentPage * perPage)
  const clear      = () => { setFilters(defaultFilters); setCurrentPage(1); router.push('/shop') }

  // Build pagination numbers — show 1 2 3 … 12 pattern
  const paginationPages = () => {
    const pages: (number | '...')[] = []
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      pages.push(1, 2, 3)
      if (currentPage > 4) pages.push('...')
      if (currentPage > 3 && currentPage < totalPages - 1) pages.push(currentPage)
      pages.push('...')
      pages.push(totalPages)
    }
    return pages
  }

  return (
    <div className="lm-container py-8">
      <Breadcrumb items={[
        { label: 'Home',     href: '/' },
        { label: 'Catalog',  href: '/shop' },
        { label: filters.brand || filters.category || 'Smartphones' },
      ]} />

      <div className="flex gap-7">
        {/* ── LEFT SIDEBAR ─────────────────────────── */}
        <div className="hidden md:block w-[220px] flex-shrink-0">
          <FilterSidebar filters={filters} onChange={setFilters} onReset={clear} />
        </div>

        {/* ── MAIN CONTENT ─────────────────────────── */}
        <div className="flex-1 min-w-0">
          <SortBar
            total={filtered.length}
            sort={filters.sort}
            onSort={s => setFilters(p => ({ ...p, sort: s }))}
            view={viewMode}
            onView={setViewMode}
          />

          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-[20px] font-bold mb-2" style={{ fontFamily: 'var(--font-poppins), sans-serif', color: 'var(--c-text)' }}>
                No products found
              </p>
              <p className="text-[14px] mb-5" style={{ color: 'var(--c-text-2)' }}>
                Try adjusting your filters or search terms.
              </p>
              <button onClick={clear} className="btn-primary">Clear Filters</button>
            </div>
          ) : (
            <>
              <ShopGrid products={paginated} view={viewMode} />

              {/* ── PAGINATION — Figma Image 2: ‹ 1 2 3 … 12 › ── */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-1.5 mt-10">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="w-9 h-9 flex items-center justify-center rounded-full transition-all disabled:opacity-30"
                    style={{ border: '1.5px solid var(--c-border)', color: 'var(--c-text-2)' }}
                  >
                    ‹
                  </button>

                  {paginationPages().map((page, i) =>
                    page === '...' ? (
                      <span key={`dots-${i}`} className="w-9 h-9 flex items-center justify-center text-[13px]" style={{ color: 'var(--c-text-3)' }}>
                        …
                      </span>
                    ) : (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page as number)}
                        className="w-9 h-9 rounded-full text-[13px] font-semibold transition-all"
                        style={{
                          background:  currentPage === page ? 'var(--c-midnight)' : 'transparent',
                          color:       currentPage === page ? '#fff' : 'var(--c-text-2)',
                          border:      currentPage === page ? 'none' : '1.5px solid var(--c-border)',
                        }}
                      >
                        {page}
                      </button>
                    )
                  )}

                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="w-9 h-9 flex items-center justify-center rounded-full transition-all disabled:opacity-30"
                    style={{ border: '1.5px solid var(--c-border)', color: 'var(--c-text-2)' }}
                  >
                    ›
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* ── MOBILE SIDEBAR OVERLAY ─────────────────── */}
      {mobileSidebar && (
        <div className="fixed inset-0 z-[1200]">
          <button
            className="absolute inset-0 w-full h-full"
            style={{ background: 'rgba(13,13,26,.45)', backdropFilter: 'blur(2px)' }}
            onClick={() => setMobileSidebar(false)}
            aria-label="Close"
          />
          <div
            className="absolute right-0 top-0 h-full w-[300px] overflow-y-auto z-10 p-5"
            style={{ background: 'var(--c-white)' }}
          >
            <FilterSidebar
              filters={filters}
              onChange={setFilters}
              onReset={clear}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="lm-container py-8">Loading catalog...</div>}>
      <ShopPageContent />
    </Suspense>
  )
}