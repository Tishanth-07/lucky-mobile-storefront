'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, ShoppingBag, Search, User, Compass } from 'lucide-react'
import { useCart } from '@/context/CartContext'

interface MobileBottomNavProps {
  onOpenSearch: () => void
}

export default function MobileBottomNav({ onOpenSearch }: MobileBottomNavProps) {
  const pathname = usePathname()
  const { cartCount } = useCart()

  const tabs = [
    { name: 'Home', href: '/', icon: <Home size={22} /> },
    { name: 'Shop', href: '/shop', icon: <Compass size={22} /> },
    { name: 'Search', href: '#', icon: <Search size={22} />, isAction: true },
    { name: 'Cart', href: '/cart', icon: <ShoppingBag size={22} />, badge: cartCount },
    { name: 'Profile', href: '/profile', icon: <User size={22} /> },
  ]

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/97 backdrop-blur-[8px] border-t border-lm-border z-[100] pb-[env(safe-area-inset-bottom)]">
      <div className="flex justify-around items-center h-[60px] px-2">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href && !tab.isAction
          
          return tab.isAction ? (
            <button
              key={tab.name}
              onClick={onOpenSearch}
              className={`flex flex-col items-center justify-center w-[44px] h-[48px] gap-1 transition-colors text-lm-muted hover:text-lm-ink`}
            >
              {tab.icon}
              <span className="text-[10px] font-semibold">{tab.name}</span>
            </button>
          ) : (
            <Link
              key={tab.name}
              href={tab.href!}
              className={`flex flex-col items-center justify-center w-[44px] h-[48px] gap-1 transition-colors relative ${
                isActive ? 'text-lm-accent' : 'text-lm-muted hover:text-lm-ink'
              }`}
            >
              {tab.icon}
              <span className="text-[10px] font-semibold">{tab.name}</span>
              
              {tab.badge ? (
                <span className="absolute top-0 right-0 bg-lm-accent text-white text-[9px] font-black w-[16px] h-[16px] rounded-full flex items-center justify-center translate-x-1 -translate-y-1">
                  {tab.badge}
                </span>
              ) : null}
              
              {isActive && (
                <div className="absolute -bottom-[6px] w-[20px] h-[3px] bg-lm-accent rounded-t-full" />
              )}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
