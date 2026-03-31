// FILE: components/shop/ShopGrid.tsx
import { Product } from '@/types'
import ProductCard from '@/components/ui/ProductCard'
import { PackageX } from 'lucide-react'

interface Props { products: Product[]; view: 'grid' | 'list' }

export default function ShopGrid({ products, view }: Props) {
  if (products.length === 0) {
    return (
      <div className="bg-white border border-border rounded-md p-16 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full bg-bg flex items-center justify-center text-text-3 mb-6">
          <PackageX size={32} />
        </div>
        <h3 className="font-poppins text-[20px] font-bold text-text mb-2">No products found</h3>
        <p className="font-poppins text-[15px] text-text-2">We couldn't find anything matching your current filters.</p>
      </div>
    )
  }

  return (
    <div className={`grid gap-4 md:gap-5 ${view === 'grid' ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-3' : 'grid-cols-1'}`}>
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}