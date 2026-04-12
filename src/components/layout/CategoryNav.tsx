'use client'
import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronRight } from 'lucide-react'
import { drawerSlideLeft, overlayFade } from '@/lib/animations'

interface SubMenu {
  col1Heading: string
  col1Links: { label: string; href: string }[]
  col2Heading: string
  col2Links: { label: string; href: string }[]
  banner: { color: string; label: string; headline: string; sub: string; href: string }
}

interface Category {
  name: string
  subMenu: SubMenu
}

const categories: Category[] = [
  {
    name: 'Smartphones',
    subMenu: {
      col1Heading: 'By Brand',
      col1Links: [
        { label: 'Apple iPhone', href: '/shop?brand=apple' },
        { label: 'Samsung Galaxy', href: '/shop?brand=samsung' },
        { label: 'Xiaomi / Redmi', href: '/shop?brand=xiaomi' },
        { label: 'OPPO', href: '/shop?brand=oppo' },
        { label: 'Vivo', href: '/shop?brand=vivo' },
        { label: 'Infinix', href: '/shop?brand=infinix' },
        { label: 'Meizu', href: '/shop?brand=meizu' },
        { label: 'Honor', href: '/shop?brand=honor' },
      ],
      col2Heading: 'By Type',
      col2Links: [
        { label: '5G Phones', href: '/shop?5g=true' },
        { label: 'Gaming Phones', href: '/shop?type=gaming' },
        { label: 'Flagship Premium', href: '/shop?type=flagship' },
        { label: 'Budget Phones', href: '/shop?maxPrice=50000' },
        { label: 'Dual SIM', href: '/shop?type=dualsim' },
      ],
      banner: { color: '#1d1d1f', label: 'Just Arrived', headline: 'iPhone 17 Series', sub: 'All variants available', href: '/shop?brand=apple' },
    },
  },
  {
    name: 'By Budget',
    subMenu: {
      col1Heading: 'Price Range',
      col1Links: [
        { label: 'Under Rs. 30,000', href: '/shop?maxPrice=30000' },
        { label: 'Rs. 30k – 50k', href: '/shop?minPrice=30000&maxPrice=50000' },
        { label: 'Rs. 50k – 100k', href: '/shop?minPrice=50000&maxPrice=100000' },
        { label: 'Rs. 100k – 200k', href: '/shop?minPrice=100000&maxPrice=200000' },
        { label: 'Above Rs. 200k', href: '/shop?minPrice=200000' },
      ],
      col2Heading: 'Top Picks',
      col2Links: [
        { label: 'Best Seller This Month', href: '/shop?sort=popular' },
        { label: 'Highest Rated', href: '/shop?sort=rating' },
        { label: 'Best Camera Phone', href: '/shop?feature=camera' },
        { label: 'Best Battery Life', href: '/shop?feature=battery' },
      ],
      banner: { color: '#2e7d32', label: 'Budget Picks', headline: 'Quality phones', sub: 'Starting Rs. 25,000', href: '/shop?maxPrice=50000' },
    },
  },
  {
    name: 'Apple',
    subMenu: {
      col1Heading: 'iPhone',
      col1Links: [
        { label: 'iPhone 17 Pro Max', href: '/product/1' },
        { label: 'iPhone 17 Pro', href: '/product/2' },
        { label: 'iPhone 17', href: '/product/3' },
        { label: 'iPhone 17 Air', href: '/product/11' },
        { label: 'iPhone 16 Series', href: '/shop?brand=apple&series=16' },
        { label: 'iPhone 15 Series', href: '/shop?brand=apple&series=15' },
      ],
      col2Heading: 'Other Apple',
      col2Links: [
        { label: 'AirPods 4', href: '/shop?category=audio&brand=apple' },
        { label: 'AirPods Pro', href: '/product/9' },
        { label: 'Apple Watch', href: '/shop?category=wearables&brand=apple' },
        { label: 'iPad', href: '/shop?category=tablets&brand=apple' },
        { label: 'Accessories', href: '/shop?category=accessories&brand=apple' },
      ],
      banner: { color: '#1d1d1f', label: 'New Arrival', headline: 'iPhone 17 Pro Max', sub: 'From Rs. 382,000', href: '/product/1' },
    },
  },
  {
    name: 'Samsung',
    subMenu: {
      col1Heading: 'Galaxy S Series',
      col1Links: [
        { label: 'Galaxy S26 Ultra', href: '/product/4' },
        { label: 'Galaxy S25 Ultra', href: '/product/5' },
        { label: 'Galaxy S25+', href: '/shop?brand=samsung&series=s25plus' },
        { label: 'Galaxy S25', href: '/shop?brand=samsung&series=s25' },
      ],
      col2Heading: 'Other Samsung',
      col2Links: [
        { label: 'Galaxy A Series', href: '/shop?brand=samsung&series=a' },
        { label: 'Galaxy M Series', href: '/shop?brand=samsung&series=m' },
        { label: 'Galaxy Z Fold', href: '/shop?brand=samsung&type=fold' },
        { label: 'Galaxy Z Flip', href: '/shop?brand=samsung&type=flip' },
        { label: 'Smart Watches', href: '/product/10' },
      ],
      banner: { color: '#1428A0', label: 'Hot Now', headline: 'Galaxy S26 Ultra', sub: 'From Rs. 322,000', href: '/product/4' },
    },
  },
  {
    name: 'Xiaomi / Redmi',
    subMenu: {
      col1Heading: 'Premium',
      col1Links: [
        { label: 'Xiaomi 15 Pro', href: '/product/12' },
        { label: 'Xiaomi 15 Ultra', href: '/shop?brand=xiaomi&series=15ultra' },
      ],
      col2Heading: 'Redmi Series',
      col2Links: [
        { label: 'Redmi Note 14 Pro', href: '/product/8' },
        { label: 'Redmi A5', href: '/product/13' },
        { label: 'Redmi Note Series', href: '/shop?brand=xiaomi&series=note' },
      ],
      banner: { color: '#FF6900', label: 'Value King', headline: 'Redmi Note 14 Pro', sub: '200MP camera from Rs. 65,000', href: '/product/8' },
    },
  },
  {
    name: 'Accessories',
    subMenu: {
      col1Heading: 'Audio',
      col1Links: [
        { label: 'TWS Earbuds', href: '/shop?category=audio&type=tws' },
        { label: 'Bluetooth Speakers', href: '/shop?category=audio&type=speakers' },
        { label: 'Wired Earphones', href: '/shop?category=audio&type=wired' },
        { label: 'Headphones', href: '/shop?category=audio&type=headphones' },
      ],
      col2Heading: 'Other',
      col2Links: [
        { label: 'Phone Cases', href: '/shop?category=accessories&type=cases' },
        { label: 'Screen Protectors', href: '/shop?category=accessories&type=screen' },
        { label: 'Chargers', href: '/shop?category=accessories&type=chargers' },
        { label: 'Power Banks', href: '/shop?category=accessories&type=powerbank' },
        { label: 'Cables', href: '/shop?category=accessories&type=cables' },
      ],
      banner: { color: '#E85D04', label: 'Deals', headline: 'Accessories Sale', sub: 'Up to 33% off', href: '/shop?category=accessories' },
    },
  },
  {
    name: 'Speakers & Audio',
    subMenu: {
      col1Heading: 'Speakers',
      col1Links: [
        { label: 'JBL Speakers', href: '/shop?brand=jbl' },
        { label: 'Sony Speakers', href: '/shop?brand=sony&category=audio' },
        { label: 'Portable Speakers', href: '/shop?category=audio&type=portable' },
      ],
      col2Heading: 'Earbuds & Headphones',
      col2Links: [
        { label: 'AirPods', href: '/shop?brand=apple&category=audio' },
        { label: 'Samsung Buds', href: '/shop?brand=samsung&category=audio' },
        { label: 'Gaming Earbuds', href: '/shop?category=audio&type=gaming' },
      ],
      banner: { color: '#1A1A2E', label: 'Top Pick', headline: 'JBL Flip 6', sub: 'IP67 waterproof', href: '/product/14' },
    },
  },
  {
    name: 'Smart Watches',
    subMenu: {
      col1Heading: 'By Brand',
      col1Links: [
        { label: 'Apple Watch', href: '/shop?category=wearables&brand=apple' },
        { label: 'Samsung Galaxy Watch', href: '/product/10' },
        { label: 'Xiaomi Watch', href: '/shop?category=wearables&brand=xiaomi' },
      ],
      col2Heading: 'By Feature',
      col2Links: [
        { label: 'Fitness Tracking', href: '/shop?category=wearables&feature=fitness' },
        { label: 'ECG / Health', href: '/shop?category=wearables&feature=health' },
        { label: 'Budget Watches', href: '/shop?category=wearables&maxPrice=30000' },
      ],
      banner: { color: '#3A3A3C', label: 'Featured', headline: 'Galaxy Watch 7', sub: '3nm chip, all-day battery', href: '/product/10' },
    },
  },
  {
    name: 'Deals & Offers',
    subMenu: {
      col1Heading: 'Active Deals',
      col1Links: [
        { label: 'Flash Sale', href: '/shop?deals=flash' },
        { label: 'Clearance', href: '/shop?deals=clearance' },
        { label: 'Bundle Offers', href: '/shop?deals=bundle' },
      ],
      col2Heading: 'Instalment',
      col2Links: [
        { label: '0% Interest Plans', href: '/shop?instalment=true' },
        { label: 'Trade-In Deals', href: '/shop?tradein=true' },
        { label: 'Student Discount', href: '/shop?deals=student' },
      ],
      banner: { color: '#C23B22', label: 'Limited', headline: 'Mega Sale', sub: 'Up to 20% off flagships', href: '/shop?deals=true' },
    },
  },
]

interface CategoryNavProps {
  isOpen: boolean
  onClose: () => void
}

export default function CategoryNav({ isOpen, onClose }: CategoryNavProps) {
  const [activeIdx, setActiveIdx] = useState(0)
  const active = categories[activeIdx]

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200]">
          {/* Overlay */}
          <motion.div
            variants={overlayFade}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute inset-0 bg-black/45"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            variants={drawerSlideLeft}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 left-0 h-screen w-[min(720px,95vw)] bg-white z-[201] flex shadow-drawer"
          >
            {/* Left Column — Category List */}
            <div className="w-[220px] bg-lm-surface border-r border-lm-border flex-shrink-0 flex flex-col">
              <div className="px-5 py-4 border-b border-lm-border flex justify-between items-center">
                <span className="font-display font-bold text-[14px] text-lm-ink">Browse All</span>
                <button
                  onClick={onClose}
                  className="text-lm-muted hover:text-lm-ink transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto py-2">
                {categories.map((cat, i) => (
                  <button
                    key={cat.name}
                    onMouseEnter={() => setActiveIdx(i)}
                    onClick={() => setActiveIdx(i)}
                    className={`w-full py-[11px] px-5 cursor-pointer flex justify-between items-center border-l-[3px] transition-all duration-150 ${
                      i === activeIdx
                        ? 'border-lm-accent bg-white text-lm-ink'
                        : 'border-transparent text-lm-muted hover:text-lm-ink'
                    }`}
                  >
                    <span className="font-body text-[14px] font-medium">{cat.name}</span>
                    <ChevronRight size={14} className="opacity-50" />
                  </button>
                ))}
              </nav>

              <div className="border-t border-lm-border pt-3 px-5 pb-4">
                <Link
                  href="/shop"
                  onClick={onClose}
                  className="text-lm-muted text-[13px] font-semibold hover:underline"
                >
                  View all products →
                </Link>
              </div>
            </div>

            {/* Right Panel — Sub-menu Content */}
            <div className="flex-1 p-7 overflow-y-auto">
              <h3 className="font-display font-bold text-[22px] text-lm-ink tracking-[-0.5px] pb-3 border-b border-lm-border mb-5">
                {active.name}
              </h3>

              <div className="grid grid-cols-2 gap-6">
                {/* Column 1 */}
                <div>
                  <h4 className="text-[11px] font-black tracking-[0.1em] uppercase text-lm-muted mb-3">
                    {active.subMenu.col1Heading}
                  </h4>
                  <div className="flex flex-col gap-2">
                    {active.subMenu.col1Links.map(link => (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={onClose}
                        className="text-[14px] font-medium text-lm-ink hover:text-lm-ink transition-colors duration-150"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Column 2 */}
                <div>
                  <h4 className="text-[11px] font-black tracking-[0.1em] uppercase text-lm-muted mb-3">
                    {active.subMenu.col2Heading}
                  </h4>
                  <div className="flex flex-col gap-2">
                    {active.subMenu.col2Links.map(link => (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={onClose}
                        className="text-[14px] font-medium text-lm-ink hover:text-lm-ink transition-colors duration-150"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Promo Banner */}
              <div
                className="rounded-[12px] p-5 text-white mt-8"
                style={{ background: active.subMenu.banner.color }}
              >
                <span className="text-[11px] font-black uppercase tracking-[0.1em] text-white/60 block mb-1">
                  {active.subMenu.banner.label}
                </span>
                <h4 className="font-display font-bold text-[20px] tracking-[-0.5px] mb-1">
                  {active.subMenu.banner.headline}
                </h4>
                <p className="text-[13px] text-white/70 mb-3">
                  {active.subMenu.banner.sub}
                </p>
                <Link
                  href={active.subMenu.banner.href}
                  onClick={onClose}
                  className="text-white font-bold text-[13px] border-b border-white/40 pb-0.5 inline-block hover:border-white transition-colors"
                >
                  Shop Now →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
