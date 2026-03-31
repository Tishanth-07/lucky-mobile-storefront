// FILE: components/shop/SortBar.tsx
'use client'
import { LayoutGrid, List } from 'lucide-react'

interface Props {
  total: number;
  sort: string;
  onSort: (s: string) => void;
  view: 'grid' | 'list';
  onView: (v: 'grid' | 'list') => void;
}

export default function SortBar({ total, sort, onSort, view, onView }: Props) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4 pb-4 border-b border-border">
      
      <p className="font-poppins text-[14px] text-text-2">
        Selected Products: <span className="font-bold text-text">{total}</span>
      </p>

      <div className="flex items-center gap-4">
        
        <div className="flex items-center gap-2">
          <span className="font-poppins text-[13px] text-text-2 hidden md:inline">Sort by:</span>
          <select
            value={sort}
            onChange={e => onSort(e.target.value)}
            className="bg-bg border border-border text-text font-poppins text-[13px] rounded-sm h-10 px-3 outline-none focus:border-border-2 appearance-none pr-8 cursor-pointer hover:border-border-2 transition-colors"
            style={{ backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%239090A0%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right .7rem top 50%', backgroundSize: '.65rem auto' }}
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="new">Newest Arrivals</option>
          </select>
        </div>

        <div className="flex items-center gap-1 bg-white border border-border rounded-sm p-1">
          <button
            onClick={() => onView('grid')}
            className={`w-8 h-8 flex items-center justify-center rounded-[4px] transition-colors ${view === 'grid' ? 'bg-midnight text-white' : 'text-text-3 hover:text-text'}`}
            aria-label="Grid view"
          >
            <LayoutGrid size={16} />
          </button>
          <button
            onClick={() => onView('list')}
            className={`w-8 h-8 flex items-center justify-center rounded-[4px] transition-colors ${view === 'list' ? 'bg-midnight text-white' : 'text-text-3 hover:text-text'}`}
            aria-label="List view"
          >
            <List size={18} />
          </button>
        </div>
        
      </div>
    </div>
  )
}