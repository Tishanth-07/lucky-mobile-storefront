'use client'

import Image from 'next/image'
import Link  from 'next/link'
import { ArrowRight, CreditCard, RefreshCcw } from 'lucide-react'

/* ─────────────────────────────────────────────────────
   Image 2 exact layout:
   Popular Products: 4 cards each with a real photo on top
   and a text+link area below.
   Card 1: white text area
   Cards 2-4: dark midnight text area

   Then: Discounts up to -50% product grid
   Then: Big Sale dark banner
──────────────────────────────────────────────────── */

const popularCards = [
  {
    label:    'POPULAR PRODUCTS',
    title:    'Smartphones',
    href:     '/shop',
    img:      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=85',
    imgAlt:   'Smartphones',
    darkText: true,
  },
  {
    label:    'POPULAR PRODUCTS',
    title:    'iPad Pro',
    href:     '/shop?category=tablets',
    img:      'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=85',
    imgAlt:   'iPad Pro',
    darkText: true,
  },
  {
    label:    'POPULAR PRODUCTS',
    title:    'Samsung Galaxy',
    href:     '/shop?brand=Samsung',
    img:      'https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=600&q=85',
    imgAlt:   'Samsung Galaxy',
    darkText: true,
  },
  {
    label:    'POPULAR PRODUCTS',
    title:    'MacBook Pro',
    href:     '/shop?category=tablets',
    img:      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=85',
    imgAlt:   'MacBook Pro',
    darkText: true,
  },
]

export default function PromoBanner() {
  return (
    <>
      {/* ══ POPULAR PRODUCTS ════════════════════════
          Image 2: photo on top, text+link below
          Card 1 = white text area, rest = dark midnight
      ═══════════════════════════════════════════════ */}
      <section style={{ background: 'var(--c-white)', padding: '64px 0' }}>
        <div className="lm-container">
          <h2
            style={{
              fontFamily:    'var(--font-poppins), sans-serif',
              fontSize:      26,
              fontWeight:    700,
              color:         'var(--c-text)',
              marginBottom:  24,
            }}
          >
            Popular Products
          </h2>

          <div
            style={{
              display:             'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap:                 16,
            }}
            className="popular-grid"
          >
            {popularCards.map((card, i) => (
              <Link
                key={i}
                href={card.href}
                style={{
                  display:        'flex',
                  flexDirection:  'column',
                  borderRadius:   16,
                  overflow:       'hidden',
                  textDecoration: 'none',
                  border:         card.darkText
                    ? 'none'
                    : '1.5px solid var(--c-border)',
                  cursor: 'pointer',
                }}
              >
                {/* Photo area */}
                <div
                  style={{
                    position:       'relative',
                    width:          '100%',
                    height:         180,
                    background:     'var(--c-bg)',
                    flexShrink:     0,
                  }}
                >
                  <Image
                    src={card.img}
                    alt={card.imgAlt}
                    fill
                    style={{ objectFit: 'cover' }}
                    unoptimized
                  />
                </div>

                {/* Text area */}
                <div
                  style={{
                    padding:    '18px 20px 20px',
                    background: card.darkText ? 'var(--c-midnight)' : 'var(--c-white)',
                    flex:       1,
                    display:    'flex',
                    flexDirection: 'column',
                    gap:        6,
                  }}
                >
                  <span
                    style={{
                      fontFamily:    'var(--font-poppins), sans-serif',
                      fontSize:      10,
                      fontWeight:    700,
                      textTransform: 'uppercase',
                      letterSpacing: '1.5px',
                      color:         card.darkText
                        ? 'rgba(255,255,255,0.35)'
                        : 'var(--c-text-3)',
                    }}
                  >
                    {card.label}
                  </span>

                  <p
                    style={{
                      fontFamily: 'var(--font-poppins), sans-serif',
                      fontSize:   18,
                      fontWeight: 700,
                      color:      card.darkText ? '#FFFFFF' : 'var(--c-text)',
                      lineHeight: 1.2,
                    }}
                  >
                    {card.title}
                  </p>

                  <span
                    style={{
                      fontFamily: 'var(--font-poppins), sans-serif',
                      fontSize:   13,
                      fontWeight: 600,
                      color:      card.darkText
                        ? 'rgba(255,255,255,0.55)'
                        : 'var(--c-text)',
                      marginTop: 6,
                    }}
                  >
                    Shop Now →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TRADE-IN PROMO BANNER ═══════════════════
          Redesigned: background image, value highlights, feature pills
      ═══════════════════════════════════════════════ */}
      <section style={{ background: 'var(--c-white)', padding: '0 0 64px' }}>
        <div className="lm-container">
          <div
            style={{
              background:    'var(--c-midnight)',
              borderRadius:  20,
              padding:       '0',
              textAlign:     'center',
              position:      'relative',
              overflow:      'hidden',
              display:       'flex',
              flexDirection: 'column',
              alignItems:    'center',
            }}
          >
            {/* Background image */}
            <div style={{
              position: 'absolute', inset: 0, zIndex: 0,
            }}>
              <Image
                src="https://images.unsplash.com/photo-1556656793-08538906a9f8?w=1400&q=80"
                alt=""
                fill
                style={{ objectFit: 'cover', opacity: 0.15 }}
                unoptimized
              />
            </div>

            {/* Content */}
            <div style={{ position: 'relative', zIndex: 1, padding: '72px 40px 56px' }}>
              <span
                style={{
                  display:       'inline-flex',
                  alignItems:    'center',
                  gap:           8,
                  fontFamily:    'var(--font-poppins), sans-serif',
                  fontSize:      11,
                  fontWeight:    700,
                  textTransform: 'uppercase',
                  letterSpacing: '2.5px',
                  color:         'var(--c-saffron)',
                  marginBottom:  24,
                  background:    'rgba(232,147,26,0.12)',
                  padding:       '8px 20px',
                  borderRadius:  30,
                }}
              >
                <RefreshCcw size={14} />
                Trade-In Program
              </span>

              <h2
                style={{
                  fontFamily:    'var(--font-poppins), sans-serif',
                  fontSize:      'clamp(28px, 4.5vw, 48px)',
                  fontWeight:    800,
                  color:         '#fff',
                  lineHeight:    1.1,
                  letterSpacing: '-1.5px',
                  maxWidth:      700,
                  margin:        '0 auto 16px',
                }}
              >
                Upgrade to the Latest<br />
                Get Up to <span style={{ color: 'var(--c-saffron)' }}>Rs. 50,000</span> Off
              </h2>

              <p
                style={{
                  fontFamily:    'var(--font-poppins), sans-serif',
                  fontSize:      15,
                  fontWeight:    400,
                  color:         'rgba(255,255,255,0.55)',
                  maxWidth:      520,
                  margin:        '0 auto 32px',
                  lineHeight:    1.65,
                }}
              >
                Bring your old phone — any brand, any condition — and walk out with a brand new device at an unbeatable price.
              </p>

              {/* Feature pills */}
              <div style={{
                display: 'flex', gap: 12, justifyContent: 'center',
                flexWrap: 'wrap', marginBottom: 36,
              }}>
                {[
                  { icon: <CreditCard size={14} />, text: '0% Installments Available' },
                  { icon: <RefreshCcw size={14} />, text: 'Free Trade-In Kit' },
                  { icon: <ArrowRight size={14} />, text: 'Instant Valuation' },
                ].map((pill, i) => (
                  <span
                    key={i}
                    style={{
                      display:      'inline-flex',
                      alignItems:   'center',
                      gap:          6,
                      padding:      '8px 16px',
                      background:   'rgba(255,255,255,0.08)',
                      border:       '1px solid rgba(255,255,255,0.12)',
                      borderRadius: 30,
                      fontFamily:   'var(--font-poppins), sans-serif',
                      fontSize:     12,
                      fontWeight:   600,
                      color:        'rgba(255,255,255,0.75)',
                    }}
                  >
                    {pill.icon}
                    {pill.text}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link
                  href="/shop"
                  style={{
                    display:       'inline-flex',
                    alignItems:    'center',
                    gap:           8,
                    height:        52,
                    padding:       '0 36px',
                    background:    'var(--c-saffron)',
                    color:         '#fff',
                    fontFamily:    'var(--font-poppins), sans-serif',
                    fontSize:      15,
                    fontWeight:    700,
                    borderRadius:  10,
                    textDecoration:'none',
                    border:        'none',
                    whiteSpace:    'nowrap',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-saffron-d)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'var(--c-saffron)' }}
                >
                  Trade In Now
                  <ArrowRight size={16} />
                </Link>

                <a
                  href="#"
                  style={{
                    display:       'inline-flex',
                    alignItems:    'center',
                    height:        52,
                    padding:       '0 36px',
                    background:    'transparent',
                    color:         '#fff',
                    fontFamily:    'var(--font-poppins), sans-serif',
                    fontSize:      15,
                    fontWeight:    600,
                    borderRadius:  10,
                    border:        '1.5px solid rgba(255,255,255,0.30)',
                    textDecoration:'none',
                    whiteSpace:    'nowrap',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.65)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.30)' }}
                >
                  How It Works
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Responsive */}
      <style>{`
        @media (max-width: 768px) {
          .popular-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 10px !important;
          }
        }
        @media (max-width: 480px) {
          .popular-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  )
}