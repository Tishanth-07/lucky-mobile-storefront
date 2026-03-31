'use client'

import Image from 'next/image'
import Link  from 'next/link'

/* ─────────────────────────────────────────────────────
   Matches the Figma "Big Summer Sale" dark section:
   - Full midnight background
   - Low-opacity decorative background image
   - Centered "Big Summer Sale" headline
   - Subtext
   - Saffron "Shop Now" CTA button
──────────────────────────────────────────────────── */
export default function BigSaleBanner() {
  return (
    <section
      style={{
        background: 'var(--c-midnight)',
        padding:    '80px 0',
        position:   'relative',
        overflow:   'hidden',
      }}
    >
      {/* Low-opacity background image */}
      <div
        style={{
          position:  'absolute',
          inset:     0,
          zIndex:    0,
          opacity:   0.25,
        }}
      >
        <Image
          src="https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=1400&q=70"
          alt=""
          fill
          style={{ objectFit: 'cover' }}
          unoptimized
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div
        className="lm-container"
        style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}
      >
        <span
          style={{
            display:       'block',
            fontFamily:    'var(--font-poppins), sans-serif',
            fontSize:      11,
            fontWeight:    700,
            textTransform: 'uppercase',
            letterSpacing: '2.5px',
            color:         'var(--c-saffron)',
            marginBottom:  16,
          }}
        >
          Limited Time Offer
        </span>

        <h2
          style={{
            fontFamily:    'var(--font-poppins), sans-serif',
            fontSize:      'clamp(32px, 5vw, 58px)',
            fontWeight:    800,
            color:         '#fff',
            letterSpacing: '-1.5px',
            lineHeight:    1.08,
            marginBottom:  8,
          }}
        >
          Big Summer Sale
        </h2>

        <p
          style={{
            fontFamily:  'var(--font-poppins), sans-serif',
            fontSize:    15,
            color:       'rgba(255,255,255,0.50)',
            marginBottom: 36,
          }}
        >
          Genuine devices. Best prices. Limited time only.
        </p>

        <Link
          href="/shop?sale=true"
          style={{
            display:       'inline-flex',
            alignItems:    'center',
            height:        52,
            padding:       '0 40px',
            background:    'var(--c-saffron)',
            color:         '#fff',
            fontFamily:    'var(--font-poppins), sans-serif',
            fontSize:      15,
            fontWeight:    700,
            borderRadius:  10,
            textDecoration:'none',
            border:        'none',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-saffron-d)' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-saffron)' }}
        >
          Shop Now
        </Link>
      </div>
    </section>
  )
}