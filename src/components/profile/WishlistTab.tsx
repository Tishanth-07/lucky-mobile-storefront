'use client'
import Link from 'next/link'
import { Heart } from 'lucide-react'
import { useWishlist } from '@/context/WishlistContext'
import { products }    from '@/data/products'
import ProductCard     from '@/components/ui/ProductCard'

export default function WishlistTab() {
  const { wishlist } = useWishlist()
  const items = products.filter(p => wishlist.includes(p.id))

  if (!items.length) {
    return (
      <div className="text-center py-20">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
          style={{ background: 'var(--c-saffron-bg)' }}
        >
          <Heart size={28} style={{ color: 'var(--c-saffron)' }} />
        </div>
        <p
          className="text-[20px] font-bold mb-2"
          style={{ fontFamily: 'var(--font-poppins), sans-serif', color: 'var(--c-text)' }}
        >
          Your wishlist is empty
        </p>
        <p className="text-[14px] mb-6" style={{ color: 'var(--c-text-2)' }}>
          Save your favourite products for later.
        </p>
        <Link href="/shop" className="btn-dark" style={{ height: 48 }}>
          Browse Products
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h2
        className="text-[20px] font-bold mb-5"
        style={{ fontFamily: 'var(--font-poppins), sans-serif', color: 'var(--c-text)' }}
      >
        Wishlist
        <span className="text-[15px] font-normal ml-2" style={{ color: 'var(--c-text-3)' }}>
          ({items.length} {items.length === 1 ? 'item' : 'items'})
        </span>
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
        {items.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}