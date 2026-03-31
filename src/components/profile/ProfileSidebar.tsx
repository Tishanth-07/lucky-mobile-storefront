// FILE: components/profile/ProfileSidebar.tsx
'use client'
import Link from 'next/link'
import { User, Package, MapPin, Heart, LogOut } from 'lucide-react'

const menu = [
  { id: 'dashboard', label: 'Dashboard', icon: User, href: '/profile' },
  { id: 'orders', label: 'My Orders', icon: Package, href: '/profile/orders' },
  { id: 'addresses', label: 'Addresses', icon: MapPin, href: '/profile/addresses' },
  { id: 'wishlist', label: 'Wishlist', icon: Heart, href: '/profile/wishlist' },
]

export default function ProfileSidebar({ activeTab = 'dashboard' }: { activeTab?: string }) {
  return (
    <div className="bg-white border border-border rounded-md p-6">
      
      <div className="flex items-center gap-4 mb-8 pb-8 border-b border-border">
        <div className="w-14 h-14 rounded-full bg-saffron-bg text-saffron flex items-center justify-center font-poppins text-[20px] font-bold">
          JD
        </div>
        <div>
          <h3 className="font-poppins text-[16px] font-bold text-text">John Doe</h3>
          <p className="font-poppins text-[13px] text-text-3">john.doe@example.com</p>
        </div>
      </div>

      <nav className="space-y-1">
        {menu.map(item => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-sm transition-colors ${
                isActive 
                  ? 'bg-midnight text-white font-medium shadow-accent' 
                  : 'text-text-2 hover:bg-bg hover:text-text'
              }`}
            >
              <Icon size={18} />
              <span className="font-poppins text-[14px]">{item.label}</span>
            </Link>
          )
        })}
        
        <button className="flex w-full items-center gap-3 px-4 py-3 rounded-sm text-red hover:bg-red/5 transition-colors mt-4">
          <LogOut size={18} />
          <span className="font-poppins text-[14px]">Log Out</span>
        </button>
      </nav>

    </div>
  )
}