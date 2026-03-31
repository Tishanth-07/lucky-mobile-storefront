// FILE: components/layout/Navbar.tsx
'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Search, Heart, ShoppingBag, User, Menu, X } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { useWishlist } from '@/context/WishlistContext'

export default function Navbar() {
  const { cartCount } = useCart()
  const { wishlistCount } = useWishlist()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white border-b border-border sticky top-0 z-50">
      <div className="lm-container h-[64px] md:h-[72px] flex items-center justify-between gap-4 md:gap-6">
        
        {/* Brand */}
        <Link href="/" className="font-poppins text-[18px] md:text-[20px] font-bold tracking-tight flex-shrink-0">
          <span className="text-text">lucky</span>
          <span className="text-saffron">mobile</span>
          <span className="text-saffron text-[12px] md:text-[14px]">.lk</span>
        </Link>

        {/* Search Bar - Full pill shape - Hidden on mobile */}
        <div className="flex-1 max-w-[480px] hidden md:block">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search for iPhones, Samsung, Xiaomi..." 
              className="w-full bg-bg border border-border rounded-full py-2.5 pl-5 pr-12 text-[14px] font-poppins outline-none focus:border-border-2 transition-colors"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-text-3 hover:text-text transition-colors">
              <Search size={18} />
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 md:gap-6">
          {/* Mobile Search Toggle */}
          <button className="md:hidden text-text-2 p-2" aria-label="Search">
            <Search size={20} />
          </button>

          {/* Account - Hidden label on mobile */}
          <Link href="/profile" className="hidden md:flex items-center gap-2 text-text-2 hover:text-text transition-colors">
            <User size={20} />
            <span className="text-[14px] font-medium font-poppins">Account</span>
          </Link>
          
          {/* Wishlist */}
          <Link href="/profile/wishlist" className="relative text-text-2 hover:text-text transition-colors p-2">
            <Heart size={20} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red text-white text-[10px] font-bold w-[18px] h-[18px] rounded-full flex items-center justify-center font-poppins">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link href="/cart" className="relative text-text-2 hover:text-text transition-colors p-2">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-saffron text-white text-[10px] font-bold w-[18px] h-[18px] rounded-full flex items-center justify-center font-poppins">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-text p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-white pt-[64px]">
          <div className="lm-container py-4">
            {/* Mobile Search */}
            <div className="mb-6">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search for iPhones, Samsung, Xiaomi..." 
                  className="w-full bg-bg border border-border rounded-full py-3 pl-5 pr-12 text-[14px] font-poppins outline-none focus:border-border-2 transition-colors"
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-text-3 hover:text-text transition-colors">
                  <Search size={18} />
                </button>
              </div>
            </div>

            {/* Mobile Nav Links */}
            <nav className="flex flex-col gap-2">
              <Link 
                href="/" 
                className="py-3 px-4 text-text font-poppins font-medium border-b border-border hover:bg-bg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                href="/shop" 
                className="py-3 px-4 text-text font-poppins font-medium border-b border-border hover:bg-bg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Shop All
              </Link>
              <Link 
                href="/shop?brand=Apple" 
                className="py-3 px-4 text-text font-poppins font-medium border-b border-border hover:bg-bg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Apple
              </Link>
              <Link 
                href="/shop?brand=Samsung" 
                className="py-3 px-4 text-text font-poppins font-medium border-b border-border hover:bg-bg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Samsung
              </Link>
              <Link 
                href="/shop?category=wearables" 
                className="py-3 px-4 text-text font-poppins font-medium border-b border-border hover:bg-bg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Wearables
              </Link>
              <Link 
                href="/shop?category=audio" 
                className="py-3 px-4 text-text font-poppins font-medium border-b border-border hover:bg-bg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Audio
              </Link>
              <Link 
                href="/about" 
                className="py-3 px-4 text-text font-poppins font-medium border-b border-border hover:bg-bg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                About Us
              </Link>
              <Link 
                href="/profile" 
                className="py-3 px-4 text-text font-poppins font-medium border-b border-border hover:bg-bg transition-colors flex items-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <User size={18} />
                My Account
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
