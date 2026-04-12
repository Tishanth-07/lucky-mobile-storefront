'use client'

export default function TickerBand() {
  const items = [
    'Free delivery on orders above Rs. 30,000',
    'Samsung Galaxy S26 Ultra — In Stock',
    '0% Instalment · 6 Major Banks',
    'WhatsApp Order: 0771943443',
    'iPhone 17 Series — All Variants',
    '10+ Years Trusted in Jaffna',
  ]

  const repeated = [...items, ...items, ...items]

  return (
    <div className="bg-lm-ink overflow-hidden py-[10px]">
      {/* Row 1 — scrolls left */}
      <div className="animate-ticker-left flex items-center whitespace-nowrap mb-1">
        {repeated.map((item, i) => (
          <span key={`l-${i}`} className="flex items-center">
            <span className="font-body text-[12px] font-medium text-white/60 tracking-[0.04em] px-4">
              {item}
            </span>
            <span className="text-lm-muted text-[12px]">·</span>
          </span>
        ))}
      </div>

      {/* Row 2 — scrolls right */}
      <div className="animate-ticker-right flex items-center whitespace-nowrap">
        {repeated.map((item, i) => (
          <span key={`r-${i}`} className="flex items-center">
            <span className="font-body text-[12px] font-medium text-white/60 tracking-[0.04em] px-4">
              {item}
            </span>
            <span className="text-lm-muted text-[12px]">·</span>
          </span>
        ))}
      </div>
    </div>
  )
}
