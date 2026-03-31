// FILE: components/product/RelatedProducts.tsx
import { Product } from '@/types'
import ProductCard from '@/components/ui/ProductCard'

export default function RelatedProducts({ products }: { products: Product[] }) {
  if (!products || products.length === 0) return null

  return (
    <div className="lm-container py-12">
      {/* Section heading — centered */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28 }}>
        <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, var(--c-border-2))' }} />
        <h2
          style={{
            fontFamily: 'var(--font-poppins), sans-serif',
            fontSize: 22,
            fontWeight: 800,
            color: 'var(--c-text)',
            margin: 0,
            whiteSpace: 'nowrap',
            textAlign: 'center',
          }}
        >
          Related Products
        </h2>
        <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, var(--c-border-2), transparent)' }} />
      </div>

      {/* Product grid — always centered */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {products.slice(0, 4).map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}