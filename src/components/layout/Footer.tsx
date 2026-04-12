import Link from 'next/link'

const footerLinks = {
  shop: [
    { label: 'iPhones', href: '/shop?brand=apple' },
    { label: 'Samsung Galaxy', href: '/shop?brand=samsung' },
    { label: 'Xiaomi / Redmi', href: '/shop?brand=xiaomi' },
    { label: 'Smart Watches', href: '/shop?category=wearables' },
    { label: 'TWS Earbuds', href: '/shop?category=audio' },
    { label: 'All Accessories', href: '/shop?category=accessories' },
  ],
  brands: [
    { label: 'Apple', href: '/shop?brand=apple' },
    { label: 'Samsung', href: '/shop?brand=samsung' },
    { label: 'Xiaomi', href: '/shop?brand=xiaomi' },
    { label: 'OPPO', href: '/shop?brand=oppo' },
    { label: 'Vivo', href: '/shop?brand=vivo' },
    { label: 'Infinix', href: '/shop?brand=infinix' },
    { label: 'Meizu', href: '/shop?brand=meizu' },
    { label: 'Honor', href: '/shop?brand=honor' },
  ],
  help: [
    { label: 'Track Order', href: '/contact' },
    { label: 'Instalment Plans', href: '/shop?instalment=true' },
    { label: 'Warranty Info', href: '/about' },
    { label: 'Return Policy', href: '/about' },
    { label: 'Region Codes Explained', href: '/about' },
    { label: 'Contact Us', href: '/contact' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Stores', href: '/contact' },
    { label: 'Blog & Guides', href: '/about' },
    { label: 'Careers', href: '/contact' },
    { label: 'WhatsApp Order', href: 'https://wa.me/94771943443' },
  ],
}

const paymentMethods = [
  'VISA', 'MASTERCARD', 'AMEX', 'LANKA QR', 'BOC', 'SAMPATH',
  'HNB', 'COMMERCIAL', "PEOPLE'S", 'SEYLAN', 'CoD', 'WHATSAPP',
]

export default function Footer() {
  return (
    <footer className="bg-lm-navy">
      <div className="max-w-content mx-auto px-6 py-16">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-3">
              <span className="font-display font-bold text-[22px]">
                <span className="text-white">Lucky</span>
                <span className="text-lm-muted">Mobile</span>
              </span>
            </Link>
            <p className="text-[13px] text-white/50 leading-[1.7] max-w-[200px]">
              Jaffna&apos;s most trusted mobile store. Genuine products, competitive prices.
            </p>
            <p className="text-lm-muted text-[14px] font-semibold mt-4">
              📞 0771 943 443
            </p>
            <p className="text-white/40 text-[12px] mt-1">
              No.05, Stanley Road, Jaffna
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-[11px] font-black tracking-[0.1em] uppercase text-white/40 mb-4">
                {title}
              </h4>
              <div className="flex flex-col gap-2.5">
                {links.map(link => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-[13px] text-white/65 hover:text-white transition-colors duration-150 font-medium"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Payment Section */}
        <div className="border-t border-white/[.08] pt-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <span className="text-[11px] text-white/40 uppercase tracking-[0.06em] flex-shrink-0">
              We accept
            </span>
            <div className="flex flex-wrap gap-2">
              {paymentMethods.map(method => (
                <span
                  key={method}
                  className="bg-white/[.08] border border-white/10 rounded-[4px] px-2.5 py-1 text-[10px] font-bold text-white/60 tracking-[0.04em]"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-5 gap-2">
          <span className="text-[12px] text-white/30">
            © 2026 Lucky Mobile. All rights reserved.
          </span>
          <span className="text-[12px] text-white/30">
            No.05, Stanley Road, Jaffna, Sri Lanka
          </span>
        </div>
      </div>
    </footer>
  )
}