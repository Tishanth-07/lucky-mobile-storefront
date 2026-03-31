import Link        from 'next/link'
import ProductCard  from '@/components/ui/ProductCard'
import { products } from '@/data/products'

export default function DiscountSection() {
  const saleProducts = products
    .filter(p => p.originalPrice > p.price)
    .slice(0, 4)

  if (!saleProducts.length) return null

  return (
    <section style={{ background: 'var(--c-bg)', padding: '64px 0' }}>
      <div className="lm-container">

        {/* Header row */}
        <div
          style={{
            display:        'flex',
            justifyContent: 'space-between',
            alignItems:     'center',
            marginBottom:   24,
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-poppins), sans-serif',
              fontSize:   26,
              fontWeight: 700,
              color:      'var(--c-text)',
            }}
          >
            Discounts up to −50%
          </h2>

          <Link
            href="/shop?sale=true"
            style={{
              fontFamily:    'var(--font-poppins), sans-serif',
              fontSize:      13,
              fontWeight:    600,
              color:         'var(--c-saffron)',
              textDecoration:'none',
              display:       'flex',
              alignItems:    'center',
              gap:           4,
            }}
          >
            View All →
          </Link>
        </div>

        {/* Product grid */}
        <div
          style={{
            display:             'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap:                 20,
          }}
          className="discount-grid"
        >
          {saleProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .discount-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 12px !important;
          }
        }
        @media (max-width: 480px) {
          .discount-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}