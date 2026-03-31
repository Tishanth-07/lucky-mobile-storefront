// FILE: app/profile/wishlist/page.tsx
'use client'
import Breadcrumb from '@/components/ui/Breadcrumb'
import ProfileSidebar from '@/components/profile/ProfileSidebar'
import ProductCard from '@/components/ui/ProductCard'
import { useWishlist } from '@/context/WishlistContext'
import { getById } from '@/data/products'

export default function WishlistPage() {
  const { wishlist } = useWishlist()
  
  // Resolve wishlist IDs to actual products
  const wishlistProducts = wishlist.map(id => getById(id)).filter(Boolean) as any[]

  return (
    <main className="flex-1 bg-bg py-12">
      <div className="lm-container">
          
          <Breadcrumb items={[
            { label: 'Home', href: '/' },
            { label: 'My Account', href: '/profile' },
            { label: 'Wishlist' }
          ]} />

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-full md:w-[280px] shrink-0 sticky top-24">
              <ProfileSidebar activeTab="wishlist" />
            </div>

            <div className="flex-1 bg-white border border-border rounded-md p-8 shadow-xs">
              <h2 className="font-poppins text-[22px] font-bold text-text mb-8">My Wishlist</h2>
              
              {wishlistProducts.length === 0 ? (
                <div className="text-center py-16 bg-bg border border-border rounded-md">
                  <h3 className="font-poppins text-[18px] font-bold text-text mb-2">Your wishlist is empty</h3>
                  <p className="font-poppins text-[15px] text-text-2">Browse our products and add your favorites here.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {wishlistProducts.map(p => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      </main>
  )
}
