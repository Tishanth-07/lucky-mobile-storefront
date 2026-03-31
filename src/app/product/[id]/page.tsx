import { notFound }    from 'next/navigation'
import Breadcrumb       from '@/components/ui/Breadcrumb'
import ImageGallery     from '@/components/product/ImageGallery'
import ProductInfo      from '@/components/product/ProductInfo'
import SpecsAccordion   from '@/components/product/SpecsAccordion'
import ReviewsSection   from '@/components/product/Reviewssection'
import RelatedProducts  from '@/components/product/RelatedProducts'
import { getById, getRelated } from '@/data/products'

export default function ProductPage({ params }: { params: { id: string } }) {
  const id      = Number(params.id)
  const product = Number.isFinite(id) ? getById(id) : undefined
  if (!product) notFound()

  return (
    <div className="pb-20">

      {/* ── TOP SECTION: Breadcrumb + 2-col layout ── */}
      <div className="lm-container py-8">
        {/* Figma: Home > Catalog > Smartphones > Apple > [product name] */}
        <Breadcrumb
          items={[
            { label: 'Home',        href: '/' },
            { label: 'Catalog',     href: '/shop' },
            { label: 'Smartphones', href: '/shop' },
            { label: product.brand, href: `/shop?brand=${product.brand}` },
            { label: product.name },
          ]}
        />

        {/* 2-col: gallery left, product info right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-start">
          <ImageGallery images={product.images} productName={product.name} />
          <ProductInfo product={product} />
        </div>
      </div>

      {/* ── BELOW FOLD: full-width Details + Reviews ── */}
      <div className="lm-container">

        {/* Details / Specs tables */}
        <SpecsAccordion specs={product.specs} description={product.description} />

        {/* Reviews with rating bars + individual cards */}
        <ReviewsSection />
      </div>

      {/* ── RELATED PRODUCTS ────────────────────────── */}
      <div style={{ background: 'var(--c-bg)', borderTop: '1px solid var(--c-border)' }}>
        <RelatedProducts products={getRelated(product)} />
      </div>
    </div>
  )
}