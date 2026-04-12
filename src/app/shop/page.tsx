'use client'
import { useState, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { LayoutGrid, LayoutList, ChevronDown, SlidersHorizontal, X } from 'lucide-react'
import { products } from '@/data/products'
import ProductCard from '@/components/ui/ProductCard'
import { Skeleton, ProductCardSkeleton } from '@/components/ui/Skeleton'
import { staggerContainer, fadeInUp } from '@/lib/animations'

const brands = ['Apple', 'Samsung', 'Xiaomi', 'OPPO', 'Vivo', 'Infinix', 'Meizu', 'Honor']
const storageOpts = ['64GB', '128GB', '256GB', '512GB', '1TB']
const sortOptions = ['Popular', 'Price: Low to High', 'Price: High to Low', 'Newest', 'Biggest Discount', 'Best Rated']

function ShopContent() {
  const searchParams = useSearchParams()
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 600000])
  const [selectedStorage, setSelectedStorage] = useState<string[]>([])
  const [inStockOnly, setInStockOnly] = useState(false)
  const [sortBy, setSortBy] = useState('Popular')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showFilters, setShowFilters] = useState(false)

  const filtered = useMemo(() => {
    let result = [...products]

    // URL param filters
    const brand = searchParams.get('brand')
    if (brand) {
      result = result.filter(p => p.brand.toLowerCase() === brand.toLowerCase())
    }

    const category = searchParams.get('category')
    if (category) {
      result = result.filter(p => p.category === category)
    }

    // User filters
    if (selectedBrands.length > 0) {
      result = result.filter(p => selectedBrands.includes(p.brand))
    }
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
    if (inStockOnly) {
      result = result.filter(p => p.inStock)
    }

    // Sort
    switch (sortBy) {
      case 'Price: Low to High': result.sort((a, b) => a.price - b.price); break
      case 'Price: High to Low': result.sort((a, b) => b.price - a.price); break
      case 'Newest': result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break
      case 'Biggest Discount': result.sort((a, b) => b.discount - a.discount); break
      case 'Best Rated': result.sort((a, b) => b.rating - a.rating); break
      default: result.sort((a, b) => b.soldCount - a.soldCount); break
    }

    return result
  }, [selectedBrands, priceRange, inStockOnly, sortBy, searchParams])

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    )
  }

  const toggleStorage = (s: string) => {
    setSelectedStorage(prev =>
      prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]
    )
  }

  return (
    <div className="max-w-content mx-auto px-6 py-10">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="font-display font-bold text-[36px] tracking-[-1px] text-lm-ink">Shop</h1>
        <p className="font-body text-[15px] text-lm-muted mt-1">Browse our full range of genuine products</p>
      </div>

      <div className="flex gap-6">
        {/* Filter Sidebar — Desktop */}
        <aside className="w-[240px] flex-shrink-0 hidden lg:block">
          {/* Depth Model: Structural (bg-lm-surface) */}
          <div className="bg-lm-surface rounded-[16px] p-5 sticky top-[100px]">
            {/* Brand */}
            <h4 className="text-[12px] font-black uppercase tracking-[0.1em] text-lm-muted mb-3">Brand</h4>
            <div className="flex flex-col gap-1.5 mb-4">
              {brands.map(brand => (
                <button
                  key={brand}
                  onClick={() => toggleBrand(brand)}
                  className="flex items-center gap-2 py-1.5 cursor-pointer group"
                >
                  <div className={`w-4 h-4 rounded-[3px] border flex items-center justify-center transition-all ${
                    selectedBrands.includes(brand)
                      ? 'bg-lm-ink border-lm-ink'
                      : 'border-lm-border bg-white group-hover:border-lm-ink'
                  }`}>
                    {selectedBrands.includes(brand) && (
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </div>
                  <span className="text-[13px] font-medium text-lm-ink">{brand}</span>
                </button>
              ))}
            </div>

            <div className="border-b border-lm-border/50 my-4" />

            {/* Price Range */}
            <h4 className="text-[12px] font-black uppercase tracking-[0.1em] text-lm-muted mb-3">Price Range</h4>
            <input
              type="range"
              min={0}
              max={600000}
              step={5000}
              value={priceRange[1]}
              onChange={e => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              className="w-full accent-lm-ink mb-2"
            />
            <div className="flex justify-between">
              <span className="font-mono text-[13px] font-medium">Rs. {priceRange[0].toLocaleString()}</span>
              <span className="font-mono text-[13px] font-medium">Rs. {priceRange[1].toLocaleString()}</span>
            </div>

            <div className="border-b border-lm-border/50 my-4" />

            {/* Storage */}
            <h4 className="text-[12px] font-black uppercase tracking-[0.1em] text-lm-muted mb-3">Storage</h4>
            <div className="flex flex-wrap gap-2 mb-4">
              {storageOpts.map(s => (
                <button
                  key={s}
                  onClick={() => toggleStorage(s)}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-medium border transition-all ${
                    selectedStorage.includes(s)
                      ? 'bg-lm-ink text-lm-white border-lm-ink'
                      : 'border-lm-border bg-white text-lm-muted hover:border-lm-ink hover:text-lm-ink'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="border-b border-lm-border/50 my-4" />

            {/* In Stock */}
            <button
              onClick={() => setInStockOnly(!inStockOnly)}
              className="flex items-center justify-between w-full py-2"
            >
              <span className="text-[13px] font-medium text-lm-ink">In Stock Only</span>
              <div className={`w-[36px] h-[20px] rounded-full transition-all p-[2px] ${
                inStockOnly ? 'bg-lm-accent' : 'bg-lm-border'
              }`}>
                <div className={`w-[16px] h-[16px] bg-white rounded-full shadow-sm transition-transform ${
                  inStockOnly ? 'translate-x-[16px]' : ''
                }`} />
              </div>
            </button>

            <div className="border-b border-lm-border/50 my-4" />

            {/* Clear All */}
            <button
              onClick={() => {
                setSelectedBrands([])
                setPriceRange([0, 600000])
                setSelectedStorage([])
                setInStockOnly(false)
              }}
              className="text-center text-lm-muted text-[13px] font-medium w-full hover:text-lm-ink transition-colors cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Sort Bar (Structural depth applied) */}
          <div className="bg-lm-surface rounded-[10px] px-4 py-3 flex items-center justify-between mb-6">
            <span className="font-body text-[14px] text-lm-muted">
              <span className="text-lm-ink font-semibold">{filtered.length}</span> products found
            </span>

            <div className="flex items-center gap-3">
              {/* Mobile filter button */}
              <button
                onClick={() => setShowFilters(true)}
                className="lg:hidden flex items-center gap-1.5 text-[13px] font-medium text-lm-ink border border-lm-border bg-white rounded-[8px] px-3 py-2"
              >
                <SlidersHorizontal size={14} />
                Filter
              </button>

              {/* View toggle */}
              <div className="hidden sm:flex items-center gap-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-[6px] transition-colors ${viewMode === 'grid' ? 'bg-lm-ink text-lm-white' : 'text-lm-muted hover:bg-white'}`}
                >
                  <LayoutGrid size={16} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-[6px] transition-colors ${viewMode === 'list' ? 'bg-lm-ink text-lm-white' : 'text-lm-muted hover:bg-white'}`}
                >
                  <LayoutList size={16} />
                </button>
              </div>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="border border-lm-border rounded-[8px] px-3 py-2 font-body text-[13px] font-medium text-lm-ink bg-white outline-none cursor-pointer hover:border-lm-ink transition-colors"
              >
                {sortOptions.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Product Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'
                : 'flex flex-col gap-3'
            }
          >
            {filtered.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                variant={viewMode === 'list' ? 'horizontal' : 'grid'}
              />
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="font-display font-semibold text-[18px] text-lm-ink mb-2">No products found</p>
              <p className="text-[14px] text-lm-muted">Try adjusting your filters</p>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Sheet */}
      {showFilters && (
        <div className="fixed inset-0 z-[200] lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowFilters(false)} />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[20px] p-6 z-10 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display font-bold text-[18px]">Filters</h3>
              <button onClick={() => setShowFilters(false)}><X size={20} /></button>
            </div>
            {/* Same filter content as sidebar */}
            <h4 className="text-[12px] font-black uppercase tracking-[0.1em] text-lm-muted mb-3">Brand</h4>
            <div className="flex flex-wrap gap-2 mb-4">
              {brands.map(brand => (
                <button
                  key={brand}
                  onClick={() => toggleBrand(brand)}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-medium border transition-all ${
                    selectedBrands.includes(brand)
                      ? 'bg-lm-ink text-lm-white border-lm-ink'
                      : 'border-lm-border text-lm-muted'
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowFilters(false)}
              className="w-full bg-lm-ink text-lm-white rounded-btn py-3 font-bold text-[14px] mt-4"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="max-w-content mx-auto px-6 py-20 flex gap-6">
        <div className="w-[240px] hidden lg:block">
          <Skeleton className="h-[400px]" />
        </div>
        <div className="flex-1">
          <Skeleton className="h-12 w-full mb-6" />
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    }>
      <ShopContent />
    </Suspense>
  )
}