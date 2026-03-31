// FILE: app/profile/addresses/page.tsx
import Breadcrumb from '@/components/ui/Breadcrumb'
import ProfileSidebar from '@/components/profile/ProfileSidebar'
import AddressesTab from '@/components/profile/AddressesTab'

export const metadata = {
  title: 'My Addresses | LuckyMobile.lk',
}

export default function AddressesPage() {
  return (
    <main className="flex-1 bg-bg py-12">
      <div className="lm-container">
          
          <Breadcrumb items={[
            { label: 'Home', href: '/' },
            { label: 'My Account', href: '/profile' },
            { label: 'Addresses' }
          ]} />

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-full md:w-[280px] shrink-0 sticky top-24">
              <ProfileSidebar activeTab="addresses" />
            </div>

            <div className="flex-1 bg-white border border-border rounded-md p-8 shadow-xs">
              <AddressesTab />
            </div>
          </div>

        </div>
      </main>
  )
}
