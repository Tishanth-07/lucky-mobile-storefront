'use client'
import { useState, type ReactNode } from 'react'
import AnnouncementBar from '@/components/layout/AnnouncementBar'
import Navbar from '@/components/layout/Navbar'
import CategoryNav from '@/components/layout/CategoryNav'
import CartDrawer from '@/components/layout/CartDrawer'
import Footer from '@/components/layout/Footer'
import MobileBottomNav from '@/components/layout/MobileBottomNav'
import SearchOverlay from '@/components/layout/SearchOverlay'
import CompareBar from '@/components/shop/CompareBar'
import { CartProvider } from '@/context/CartContext'
import { WishlistProvider } from '@/context/WishlistContext'
import { CompareProvider } from '@/hooks/useCompare'
import { ToastProvider } from '@/components/ui/ToastProvider'

export default function ClientLayout({ children }: { children: ReactNode }) {
  const [megaMenuOpen, setMegaMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <CartProvider>
      <WishlistProvider>
        <CompareProvider>
          <ToastProvider>
            <AnnouncementBar />
            <Navbar
              onOpenMegaMenu={() => setMegaMenuOpen(true)}
              onOpenCart={() => setCartOpen(true)}
              onOpenSearch={() => setSearchOpen(true)}
            />
            <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
            <CategoryNav
              isOpen={megaMenuOpen}
              onClose={() => setMegaMenuOpen(false)}
            />
            <CartDrawer
              isOpen={cartOpen}
              onClose={() => setCartOpen(false)}
            />
            <CompareBar />
            <main className="min-h-screen">
              {children}
            </main>
            <Footer />
            <MobileBottomNav onOpenSearch={() => setSearchOpen(true)} />
          </ToastProvider>
        </CompareProvider>
      </WishlistProvider>
    </CartProvider>
  )
}
