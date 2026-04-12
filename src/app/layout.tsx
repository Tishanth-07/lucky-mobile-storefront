import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'
import ClientLayout from '@/components/layout/ClientLayout'

export const metadata: Metadata = {
  title: "LuckyMobile.lk – Jaffna's #1 Premium Mobile Store",
  description: "Jaffna's most trusted premium mobile store since 2010. TRCSL approved. Apple, Samsung, Xiaomi. Same-day delivery. 100% genuine devices.",
  keywords: 'mobile phones jaffna, iphone sri lanka, samsung jaffna, luckymobile',
}

export const viewport = {
  themeColor: '#1A1A2E',
}

import CustomCursor from '@/components/ui/CustomCursor'
import ScrollProgress from '@/components/ui/ScrollProgress'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body bg-lm-bg text-lm-ink antialiased grain-surface">
        <ScrollProgress />
        <CustomCursor />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}