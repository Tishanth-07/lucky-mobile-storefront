// FILE: components/shop/FilterSidebar.tsx
'use client'
import { useState } from 'react'
import { ChevronDown, Check, Search } from 'lucide-react'

export interface FilterState {
  brand: string; category: string; minPrice: number; maxPrice: number; sort: string;
}

interface Props {
  filters: FilterState; 
  onChange: (f: FilterState) => void;
  onReset: () => void; 
}

const brands = ['Apple','Samsung','Xiaomi','Oppo','OnePlus','Realme','Nokia','Poco']

function Accordion({ title, defaultOpen = true, children }: { title: string; defaultOpen?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-border">
      <button 
        type="button" 
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4"
      >
        <span className="font-poppins text-[14px] font-bold text-text uppercase tracking-widest">{title}</span>
        <ChevronDown size={18} className={`text-text-3 transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`${open ? 'block' : 'hidden'} pb-5`}>
        {children}
      </div>
    </div>
  )
}

export default function FilterSidebar({ filters, onChange, onReset }: Props) {
  const [brandSearch, setBrandSearch] = useState('')
  const [minInput, setMinInput] = useState(filters.minPrice ? String(filters.minPrice) : '')
  const [maxInput, setMaxInput] = useState(filters.maxPrice ? String(filters.maxPrice) : '')

  const filteredBrands = brands.filter(b => b.toLowerCase().includes(brandSearch.toLowerCase()))

  const applyPrice = () => {
    const min = Number(minInput), max = Number(maxInput)
    onChange({ ...filters, minPrice: isNaN(min) ? 0 : min, maxPrice: isNaN(max) ? 0 : max })
  }

  const setBrand = (b: string) => { onChange({ ...filters, brand: b === filters.brand ? '' : b }) }

  return (
    <aside className="bg-white border border-border rounded-md sticky top-24 h-fit">
      
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-bg rounded-t-md">
        <h3 className="font-poppins text-[16px] font-bold text-text">Filters</h3>
        <button 
          onClick={onReset} 
          className="font-poppins text-[12px] font-semibold text-text-3 hover:text-red transition-colors"
        >
          Reset All
        </button>
      </div>

      <div className="px-5">
        
        {/* BRAND */}
        <Accordion title="Brand">
          <div className="relative mb-4">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-3 pointer-events-none" />
            <input
              type="text" 
              placeholder="Search brand"
              value={brandSearch}
              onChange={e => setBrandSearch(e.target.value)}
              className="w-full bg-white border border-border rounded-sm py-2 pl-9 pr-3 text-[13px] font-poppins outline-none focus:border-border-2"
            />
          </div>
          <div className="space-y-3 max-h-[220px] overflow-y-auto pr-2">
            {filteredBrands.map(brand => {
              const active = filters.brand === brand
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setBrand(brand)}
                  className="flex items-center gap-3 w-full text-left group"
                >
                  <span className={`w-[18px] h-[18px] rounded-sm flex flex-shrink-0 items-center justify-center transition-colors border ${active ? 'bg-midnight border-midnight' : 'bg-white border-border-2 group-hover:border-midnight'}`}>
                    {active && <Check size={12} className="text-white" />}
                  </span>
                  <span className={`font-poppins text-[14px] ${active ? 'text-text font-medium' : 'text-text-2 group-hover:text-text'}`}>
                    {brand}
                  </span>
                </button>
              )
            })}
          </div>
        </Accordion>

        {/* PRICE */}
        <Accordion title="Price Range" defaultOpen={false}>
          <div className="flex items-center gap-3 mb-3">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 font-poppins text-[12px] text-text-3 pointer-events-none">Rs.</span>
              <input
                type="number" min={0} value={minInput} onChange={e => setMinInput(e.target.value)}
                className="w-full bg-white border border-border rounded-sm h-10 pl-8 pr-2 text-[13px] font-poppins outline-none focus:border-border-2"
                placeholder="Min"
              />
            </div>
            <span className="text-text-3">-</span>
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 font-poppins text-[12px] text-text-3 pointer-events-none">Rs.</span>
              <input
                type="number" min={0} value={maxInput} onChange={e => setMaxInput(e.target.value)}
                className="w-full bg-white border border-border rounded-sm h-10 pl-8 pr-2 text-[13px] font-poppins outline-none focus:border-border-2"
                placeholder="Max"
              />
            </div>
          </div>
          <button 
            type="button" 
            onClick={applyPrice}
            className="w-full h-10 bg-bg text-text font-poppins text-[13px] font-bold rounded-sm border border-border hover:bg-white hover:border-midnight transition-colors"
          >
            Apply Range
          </button>
        </Accordion>

      </div>
    </aside>
  )
}