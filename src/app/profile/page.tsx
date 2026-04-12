'use client'
import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Package, Heart, MapPin, Settings, LogOut } from 'lucide-react'
import { useWishlist } from '@/context/WishlistContext'
import { products } from '@/data/products'
import ProductCard from '@/components/ui/ProductCard'

const navItems = [
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'addresses', label: 'Addresses', icon: MapPin },
  { id: 'settings', label: 'Settings', icon: Settings },
]

function ProfileContent() {
  const searchParams = useSearchParams()
  const tabParam = searchParams.get('tab')
  const [activeTab, setActiveTab] = useState(tabParam || 'orders')
  const { wishlist } = useWishlist()

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id))

  return (
    <div className="max-w-content mx-auto px-6 py-10">
      <div className="flex gap-8">
        {/* Sidebar */}
        <aside className="w-[260px] flex-shrink-0 hidden lg:block">
          <div className="bg-white rounded-[16px] border border-lm-border p-5 sticky top-[100px]">
            {/* Avatar */}
            <div className="flex flex-col items-center mb-6">
              <div className="w-16 h-16 rounded-full bg-lm-surface flex items-center justify-center mb-3">
                <span className="font-display font-bold text-[22px] text-lm-ink">LM</span>
              </div>
              <p className="font-body font-semibold text-[16px] text-lm-ink">Lucky Mobile</p>
              <p className="text-lm-muted text-[13px]">customer@luckymobile.lk</p>
              <span className="bg-[#FBF5E6] text-[#92400E] text-[12px] font-bold px-3 py-1.5 rounded-full mt-2">
                ★ 1,240 pts
              </span>
            </div>

            {/* Nav */}
            <nav className="flex flex-col gap-1">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-[10px] cursor-pointer transition-all w-full text-left ${
                    activeTab === item.id
                      ? 'bg-lm-surface text-lm-ink font-semibold'
                      : 'text-lm-muted hover:bg-lm-surface hover:text-lm-ink'
                  }`}
                >
                  <item.icon size={16} />
                  <span className="text-[14px]">{item.label}</span>
                </button>
              ))}
              <button className="flex items-center gap-3 px-4 py-3 rounded-[10px] text-lm-muted hover:bg-red-50 hover:text-red-500 transition-all w-full text-left mt-2">
                <LogOut size={16} />
                <span className="text-[14px]">Sign Out</span>
              </button>
            </nav>
          </div>
        </aside>

        {/* Content */}
        <div className="flex-1">
          {/* Mobile tab bar */}
          <div className="flex gap-2 mb-6 lg:hidden overflow-x-auto scroll-hide">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-[13px] font-medium transition-all ${
                  activeTab === item.id
                    ? 'bg-lm-ink text-lm-white'
                    : 'bg-white border border-lm-border text-lm-muted'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {activeTab === 'orders' && (
            <div>
              <h2 className="font-display font-bold text-[28px] text-lm-ink mb-6">Your Orders</h2>
              <div className="bg-white rounded-[12px] border border-lm-border p-8 text-center">
                <Package size={40} className="text-lm-border mx-auto mb-3" />
                <p className="font-body font-semibold text-[16px] text-lm-ink mb-1">No orders yet</p>
                <p className="text-[13px] text-lm-muted">Your order history will appear here</p>
              </div>
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div>
              <h2 className="font-display font-bold text-[28px] text-lm-ink mb-6">
                Wishlist ({wishlistedProducts.length})
              </h2>
              {wishlistedProducts.length === 0 ? (
                <div className="bg-white rounded-[12px] border border-lm-border p-8 text-center">
                  <Heart size={40} className="text-lm-border mx-auto mb-3" />
                  <p className="font-body font-semibold text-[16px] text-lm-ink mb-1">Wishlist is empty</p>
                  <p className="text-[13px] text-lm-muted">Save items you love for later</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                  {wishlistedProducts.map(p => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'addresses' && (
            <div>
              <h2 className="font-display font-bold text-[28px] text-lm-ink mb-6">Saved Addresses</h2>
              <div className="bg-white rounded-[12px] border border-lm-border p-8 text-center">
                <MapPin size={40} className="text-lm-border mx-auto mb-3" />
                <p className="font-body font-semibold text-[16px] text-lm-ink mb-1">No addresses saved</p>
                <p className="text-[13px] text-lm-muted">Add an address during checkout</p>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div>
              <h2 className="font-display font-bold text-[28px] text-lm-ink mb-6">Account Settings</h2>
              <div className="bg-white rounded-[12px] border border-lm-border p-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-[12px] font-medium text-lm-muted block mb-1.5">Full Name</label>
                    <input type="text" defaultValue="Lucky Mobile Customer" className="w-full bg-lm-surface border border-lm-border rounded-[8px] px-3 py-2.5 text-[14px] outline-none focus:border-lm-ink" />
                  </div>
                  <div>
                    <label className="text-[12px] font-medium text-lm-muted block mb-1.5">Email</label>
                    <input type="email" defaultValue="customer@luckymobile.lk" className="w-full bg-lm-surface border border-lm-border rounded-[8px] px-3 py-2.5 text-[14px] outline-none focus:border-lm-ink" />
                  </div>
                  <div>
                    <label className="text-[12px] font-medium text-lm-muted block mb-1.5">Phone</label>
                    <input type="tel" defaultValue="077 194 3443" className="w-full bg-lm-surface border border-lm-border rounded-[8px] px-3 py-2.5 text-[14px] outline-none focus:border-lm-ink" />
                  </div>
                  <button className="bg-lm-ink text-lm-white px-6 py-3 rounded-btn font-bold text-[14px] hover:bg-lm-ink/85 transition-colors">
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ProfilePage() {
  return (
    <Suspense fallback={
      <div className="max-w-content mx-auto px-6 py-20">
        <div className="animate-pulse h-96 bg-lm-surface rounded-card" />
      </div>
    }>
      <ProfileContent />
    </Suspense>
  )
}