// FILE: components/home/CategoryGrid.tsx
import Link from 'next/link'
import { Smartphone, Apple, Watch, Headphones, Monitor, Gamepad2 } from 'lucide-react'

export default function CategoryGrid() {
  const categories = [
    { icon: Smartphone, label: 'Phones', href: '/shop', iconBg: 'rgba(232,147,26,0.12)', iconColor: 'var(--c-saffron)' },
    { icon: Apple, label: 'Apple', href: '/shop?brand=Apple', iconBg: 'rgba(0,0,0,0.07)', iconColor: '#111111' },
    { icon: Watch, label: 'Wearables', href: '/shop?category=wearables', iconBg: 'rgba(124,58,237,0.10)', iconColor: '#7C3AED' },
    { icon: Headphones, label: 'Headphones', href: '/shop?category=audio', iconBg: 'rgba(14,165,233,0.10)', iconColor: '#0EA5E9' },
    { icon: Monitor, label: 'Computers', href: '/shop?category=tablets', iconBg: 'rgba(22,163,74,0.10)', iconColor: '#16A34A' },
    { icon: Gamepad2, label: 'Gaming', href: '/shop?category=accessories', iconBg: 'rgba(224,32,32,0.10)', iconColor: 'var(--c-red)' }
  ]

  return (
    <section style={{ background: 'var(--c-white)', padding: '64px 0' }}>
      <div className="lm-container">
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '28px' }}>
          <h2 style={{ fontFamily: 'var(--font-poppins)', fontSize: '24px', fontWeight: 700, color: 'var(--c-text)' }}>
            Browse by Category
          </h2>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'var(--c-white)', border: '1.5px solid var(--c-border)', color: 'var(--c-text-2)', fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'border-color 0.2s' }} className="hover:border-[var(--c-border-2)]">
              ←
            </button>
            <button style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'var(--c-white)', border: '1.5px solid var(--c-border)', color: 'var(--c-text-2)', fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'border-color 0.2s' }} className="hover:border-[var(--c-border-2)]">
              →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-[14px]">
          {categories.map((cat, i) => {
            const Icon = cat.icon
            return (
              <Link key={i} href={cat.href} style={{ background: 'var(--c-bg)', border: '1.5px solid var(--c-border)', borderRadius: '12px', padding: '18px 12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', cursor: 'pointer', textAlign: 'center', textDecoration: 'none', transition: 'border-color 0.2s' }} className="hover:border-[var(--c-saffron-bd)]">
                <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: cat.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={22} color={cat.iconColor} />
                </div>
                <span style={{ fontFamily: 'var(--font-poppins)', fontSize: '13px', fontWeight: 600, color: 'var(--c-text)' }}>
                  {cat.label}
                </span>
              </Link>
            )
          })}
        </div>

      </div>
    </section>
  )
}