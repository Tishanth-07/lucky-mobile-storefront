// FILE: app/layout.tsx
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Poppins } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/context/CartContext'
import { WishlistProvider } from '@/context/WishlistContext'
import { ToastProvider } from '@/components/ui/ToastProvider'
import AnnouncementBar from '@/components/layout/AnnouncementBar'
import Navbar from '@/components/layout/Navbar'
import CategoryNav from '@/components/layout/CategoryNav'
import Footer from '@/components/layout/Footer'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "LuckyMobile.lk – Jaffna's #1 Premium Mobile Store",
  description: "Jaffna's most trusted premium mobile store since 2010. TRCSL approved. Apple, Samsung, Xiaomi. Same-day delivery. 100% genuine devices.",
  keywords: 'mobile phones jaffna, iphone sri lanka, samsung jaffna, luckymobile',
}

export const viewport = {
  themeColor: '#0D0D1A',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable}`}>
      <body className="font-poppins bg-bg text-text antialiased">
        <CartProvider>
          <WishlistProvider>
            <ToastProvider>
              <AnnouncementBar />
              <Navbar />
              <CategoryNav />
              <main className="min-h-screen pb-20 md:pb-0">
                {children}
              </main>
              <Footer />
            </ToastProvider>
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  )
}