// FILE: app/profile/orders/page.tsx
import Breadcrumb from '@/components/ui/Breadcrumb'
import ProfileSidebar from '@/components/profile/ProfileSidebar'
import OrdersTab from '@/components/profile/OrdersTab'

export const metadata = {
  title: 'My Orders | LuckyMobile.lk',
}

export default function OrdersPage() {
  return (
    <main className="flex-1 bg-bg py-12">
      <div className="lm-container">
          
          <Breadcrumb items={[
            { label: 'Home', href: '/' },
            { label: 'My Account', href: '/profile' },
            { label: 'Orders' }
          ]} />

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-full md:w-[280px] shrink-0 sticky top-24">
              <ProfileSidebar activeTab="orders" />
            </div>

            <div className="flex-1 bg-white border border-border rounded-md p-8 shadow-xs">
              <OrdersTab />
            </div>
          </div>

        </div>
      </main>
  )
}
