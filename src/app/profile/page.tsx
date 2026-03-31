// FILE: app/profile/page.tsx
import Breadcrumb from '@/components/ui/Breadcrumb'
import ProfileSidebar from '@/components/profile/ProfileSidebar'
import { Package, Truck, Heart, MapPin } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'My Profile | LuckyMobile.lk',
  description: 'Manage your account, orders, and addresses.',
}

export default function ProfilePage() {
  return (
    <main className="flex-1 bg-bg py-12">
      <div className="lm-container">
          
          <Breadcrumb items={[
            { label: 'Home', href: '/' },
            { label: 'My Account' }
          ]} />

          <div className="flex flex-col md:flex-row gap-6 md:gap-8">
            <div className="w-full md:w-[280px] shrink-0">
              <ProfileSidebar activeTab="dashboard" />
            </div>

            <div className="flex-1">
              <div className="bg-white border border-border rounded-md p-8 shadow-xs">
                <h1 className="font-poppins text-[28px] font-bold text-text mb-2">Welcome back, John!</h1>
                <p className="font-poppins text-[15px] text-text-2 mb-10">
                  Manage your recent orders, addresses, and account details all in one place.
                </p>

                {/* Dashboard Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
                  {[
                    { label: 'Total Orders', value: '12', icon: Package, href: '/profile/orders' },
                    { label: 'To Receive', value: '1', icon: Truck, href: '/profile/orders' },
                    { label: 'Wishlist', value: '5', icon: Heart, href: '/profile/wishlist' },
                    { label: 'Addresses', value: '2', icon: MapPin, href: '/profile/addresses' },
                  ].map(stat => {
                    const Icon = stat.icon
                    return (
                      <Link key={stat.label} href={stat.href} className="bg-bg border border-border rounded-md p-6 flex flex-col items-center justify-center text-center hover:border-midnight transition-colors group">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4 text-text group-hover:text-midnight transition-colors">
                          <Icon size={20} />
                        </div>
                        <span className="font-poppins text-[24px] font-bold text-text mb-1">{stat.value}</span>
                        <span className="font-poppins text-[13px] font-bold uppercase tracking-widest text-text-3">{stat.label}</span>
                      </Link>
                    )
                  })}
                </div>

                {/* Recent Orders Snapshot */}
                <div>
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
                    <h2 className="font-poppins text-[18px] font-bold text-text">Recent Orders</h2>
                    <Link href="/profile/orders" className="font-poppins text-[13px] font-bold text-text hover:text-saffron transition-colors">
                      View All →
                    </Link>
                  </div>
                  
                  <div className="bg-bg border border-border rounded-md p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-saffron-bg text-[#9A5A00] rounded-sm flex items-center justify-center font-bold">
                        <Truck size={20} />
                      </div>
                      <div>
                        <p className="font-poppins text-[15px] font-bold text-text">Order #LM-24901</p>
                        <p className="font-poppins text-[13px] text-text-2">Expected delivery: Oct 18, 2025</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-poppins text-[15px] font-bold text-text">Rs. 345,000</p>
                      <span className="inline-block mt-1 font-poppins text-[11px] font-bold uppercase tracking-widest text-[#9A5A00] bg-saffron-bg px-2 py-1 rounded">
                        Processing
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

      </div>
    </main>
  )
}