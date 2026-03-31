'use client'
import { useState, useEffect, useRef, useCallback } from 'react'
import Link  from 'next/link'
import Image from 'next/image'
import {
  ArrowRight, ChevronLeft, ChevronRight,
  ShieldCheck, Truck, RotateCcw, CreditCard,
} from 'lucide-react'

/*
  ═══════════════════════════════════════════════════════════
  COLOR SYSTEM — sourced 100% from globals.css :root tokens
  ───────────────────────────────────────────────────────────
  Only these two brand colors are used anywhere in this file:

    --c-midnight   #0D0D1A  → dark backgrounds, text, borders
    --c-saffron    #E8931A  → ALL accent — eyebrows, CTAs, active dots, price

  Supporting surface colors (also from globals.css):
    --c-white      #FFFFFF  → card backgrounds, page bg
    --c-bg         #F7F7F9  → image area bg, trust pill bg, alt sections
    --c-bg-2       #EEEEEF  → banner bg variation
    --c-saffron-bg #FFF4E0  → warm tint banner bg
    --c-saffron-bd #F5C978  → warm border
    --c-text       #0D0D1A  → primary text (same as midnight)
    --c-text-2     #4A4A5A  → secondary text / sub-copy
    --c-text-3     #9090A0  → tertiary / hint text
    --c-border     #E8E8EE  → card borders, dividers
    --c-border-2   #CFCFDB  → stronger border

  BANNER BACKGROUNDS — built from tokens only:
    Slide 1  --c-bg         #F7F7F9  neutral light
    Slide 2  --c-saffron-bg #FFF4E0  warm saffron tint
    Slide 3  --c-bg-2       #EEEEEF  cool grey
    Slide 4  --c-midnight   #0D0D1A  dark — photo slide

  MINI BANNER BACKGROUNDS:
    Card 1  --c-white       #FFFFFF
    Card 2  --c-midnight    #0D0D1A
    Card 3  --c-saffron-bg  #FFF4E0
    Card 4  --c-bg-2        #EEEEEF

  RULES:
  ✗  No blue (#1D6AE8), no green (#16A34A), no invented colors
  ✗  No floating card overlays on images
  ✗  No badge stacks, no info overload
  ✓  --c-saffron is the ONE accent color across all 4 slides
  ✓  Every slide uses the same TextBlock component
  ✓  Crossfade only — zero translate / scale animations
  ✓  3 second auto-rotate
  ═══════════════════════════════════════════════════════════
*/

/* ── Exact token values ─────────────────────────────────── */
const C = {
  midnight:  '#0D0D1A',
  midnight2: '#181828',
  saffron:   '#E8931A',
  saffronD:  '#C97A0F',
  saffronBg: '#FFF4E0',
  saffronBd: '#F5C978',
  white:     '#FFFFFF',
  bg:        '#F7F7F9',
  bg2:       '#EEEEEF',
  text:      '#0D0D1A',
  text2:     '#4A4A5A',
  text3:     '#9090A0',
  border:    '#E8E8EE',
  border2:   '#CFCFDB',
} as const

/* ── Shared font styles — identical on every slide ──────── */
const F = {
  eyebrow: {
    fontFamily:    'var(--font-poppins), sans-serif',
    fontSize:       10,
    fontWeight:    700  as const,
    letterSpacing: '2.5px',
    textTransform: 'uppercase' as const,
    lineHeight:     1,
    display:       'block' as const,
  },
  h1: {
    fontFamily:    'var(--font-poppins), sans-serif',
    fontWeight:    800  as const,
    lineHeight:     1.02,
    letterSpacing: '-1.8px',
    display:       'block' as const,
  },
  price: {
    fontFamily: 'var(--font-poppins), sans-serif',
    fontWeight: 700  as const,
    fontSize:    20,
    lineHeight:   1,
    color:       '#0D0D1A',
  },
  sub: {
    fontFamily: 'var(--font-poppins), sans-serif',
    fontWeight: 400  as const,
    fontSize:    14,
    lineHeight:  1.65,
    color:      '#4A4A5A',
  },
}

/* ── Slide data ─────────────────────────────────────────── */
const SLIDES = [
  {
    id:     0,
    layout: 'img-left' as const,
    /* --c-bg  #F7F7F9 */
    bg:     '#F7F7F9',
    eyebrow:'New Arrival · 2025',
    line1:  'iPhone 15',
    line2:  'Pro Max',
    price:  'From Rs. 229,900',
    sub:    '100% genuine · Official 1-year warranty · Same-day delivery in Jaffna.',
    cta:    'Shop iPhone 15 Pro',
    ctaTo:  '/shop?brand=Apple',
    ghost:  'View All Apple',
    ghostTo:'/shop?brand=Apple',
    img:    'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&q=90',
  },
  {
    id:     1,
    layout: 'img-center' as const,
    /* --c-saffron-bg  #FFF4E0 */
    bg:     '#FFF4E0',
    eyebrow:'Best in Android · 2025',
    line1:  'Galaxy S24',
    line2:  'Ultra',
    price:  'From Rs. 189,900',
    sub:    '200MP camera · Built-in S Pen · 6.8″ QHD+ display.',
    cta:    'Shop Samsung',
    ctaTo:  '/shop?brand=Samsung',
    ghost:  'Compare Models',
    ghostTo:'/shop?brand=Samsung',
    img:    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=90',
    img2:   'https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=800&q=90',
  },
  {
    id:     2,
    layout: 'img-right' as const,
    /* --c-bg-2  #EEEEEF */
    bg:     '#EEEEEF',
    eyebrow:'Wearables · Official Stock',
    line1:  'Apple Watch',
    line2:  'Series 9',
    price:  'From Rs. 79,900',
    sub:    'Track fitness, monitor your heart, stay connected — all day long.',
    cta:    'Shop Apple Watch',
    ctaTo:  '/shop?category=wearables',
    ghost:  'All Wearables',
    ghostTo:'/shop?category=wearables',
    img:    'https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=800&q=90',
  },
  {
    id:     3,
    layout: 'img-full' as const,
    /* --c-midnight  #0D0D1A */
    bg:     '#0D0D1A',
    eyebrow:'Premium Audio · Official Stock',
    line1:  'AirPods Pro',
    line2:  '2nd Generation',
    price:  'From Rs. 49,900',
    sub:    'Active Noise Cancellation. Adaptive Transparency. Spatial Audio.',
    cta:    'Shop AirPods Pro',
    ctaTo:  '/shop?category=audio',
    ghost:  'All Audio',
    ghostTo:'/shop?category=audio',
    img:    'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=1400&q=90',
  },
]

/* ── Mini banners ───────────────────────────────────────── */
const MINI = [
  {
    label: 'NEW ARRIVAL',
    title: 'Samsung Galaxy\nS24 Ultra',
    price: 'Rs. 189,900',
    href:  '/shop?brand=Samsung',
    bg:    '#0D0D1A',
    text:  '#FFFFFF',
    img:   'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&q=85',
  },
  {
    label: 'BESTSELLER',
    title: 'AirPods Pro\n2nd Gen',
    price: 'Rs. 49,900',
    href:  '/shop?category=audio',
    bg:    '#0D0D1A',
    text:  '#FFFFFF',
    img:   'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&q=85',
  },
  {
    label: 'WEARABLES',
    title: 'Apple Watch\nSeries 9',
    price: 'Rs. 79,900',
    href:  '/shop?category=wearables',
    bg:    '#0D0D1A',
    text:  '#FFFFFF',
    img:   'https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=400&q=85',
  },
  {
    label: 'WORKSTATION',
    title: 'iPad Pro M4',
    price: 'Rs. 149,900',
    href:  '/shop?category=tablets',
    bg:    '#0D0D1A',
    text:  '#FFFFFF',
    img:   'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=85',
  },
]

const TRUST = [
  { Icon: ShieldCheck, label: '1 Year Warranty' },
  { Icon: Truck,       label: 'Free Delivery'   },
  { Icon: RotateCcw,   label: '14-Day Returns'  },
  { Icon: CreditCard,  label: '0% Installment'  },
]

const DURATION = 3000

type Slide = typeof SLIDES[number] & { img2?: string }

/* ═══════════════════════════════════════════════════════════
   SHARED TEXT BLOCK
   Identical structure on all 4 slides — only colors differ
   between light slides (text = midnight) and dark slide (white)
═══════════════════════════════════════════════════════════ */
function TextBlock({ s, dark = false }: { s: Slide; dark?: boolean }) {
  const primary   = dark ? C.white                   : C.text
  const secondary = dark ? 'rgba(255,255,255,0.58)'  : C.text2
  const ghostClr  = dark ? 'rgba(255,255,255,0.65)'  : C.text2
  const ghostBd   = dark ? 'rgba(255,255,255,0.25)'  : C.border2

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      justifyContent: 'center', height: '100%',
    }}>
      {/* Eyebrow — always saffron */}
      <span style={{ ...F.eyebrow, color: C.saffron, marginBottom: 16 }}>
        {s.eyebrow}
      </span>

      {/* H1 — line1 primary, line2 saffron */}
      <h2 style={{ margin: '0 0 20px' }}>
        <span style={{ ...F.h1, fontSize: 'clamp(36px,4vw,54px)', color: primary }}>
          {s.line1}
        </span>
        <span style={{ ...F.h1, fontSize: 'clamp(36px,4vw,54px)', color: C.saffron }}>
          {s.line2}
        </span>
      </h2>

      {/* Price — always midnight on light, white on dark */}
      <p style={{ ...F.price, color: primary, marginBottom: 10 }}>
        {s.price}
      </p>

      {/* Sub-copy */}
      <p style={{ ...F.sub, color: secondary, marginBottom: 32, maxWidth: 310 }}>
        {s.sub}
      </p>

      {/* CTAs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>

        {/* Primary — saffron fill, always */}
        <Link href={s.ctaTo} style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background:   C.saffron,
          color:        C.white,
          fontFamily:   'var(--font-poppins), sans-serif',
          fontSize:      13,
          fontWeight:    700,
          height:        46,
          padding:      '0 22px',
          borderRadius:  10,
          textDecoration:'none',
          whiteSpace:   'nowrap',
        }}>
          {s.cta}
          <ArrowRight size={14} />
        </Link>

        {/* Ghost — text link with underline */}
        <Link href={s.ghostTo} style={{
          display:        'inline-flex',
          alignItems:     'center',
          fontFamily:     'var(--font-poppins), sans-serif',
          fontSize:        13,
          fontWeight:      500,
          color:           ghostClr,
          textDecoration: 'none',
          borderBottom:   `1.5px solid ${ghostBd}`,
          paddingBottom:   2,
          whiteSpace:     'nowrap',
          lineHeight:      1,
        }}>
          {s.ghost}
        </Link>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════════ */
export default function HeroSection() {
  const [cur,      setCur]      = useState(0)
  const [show,     setShow]     = useState(true)
  const [progress, setProgress] = useState(0)
  const [paused,   setPaused]   = useState(false)

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const progRef  = useRef<ReturnType<typeof setInterval> | null>(null)
  const N        = SLIDES.length

  const goTo = useCallback((next: number) => {
    if (next === cur) return
    setShow(false)
    setTimeout(() => { setCur(next); setProgress(0); setShow(true) }, 200)
  }, [cur])

  const goNext = useCallback(() => goTo((cur + 1) % N), [goTo, cur, N])
  const goPrev = useCallback(() => goTo((cur - 1 + N) % N), [goTo, cur, N])

  const startAuto = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    if (progRef.current)  clearInterval(progRef.current)
    let elapsed = 0
    progRef.current  = setInterval(() => {
      elapsed += 40
      setProgress(p => Math.min((elapsed / DURATION) * 100, 100))
    }, 40)
    timerRef.current = setInterval(() => {
      elapsed = 0
      setProgress(0)
      setCur(c => {
        const next = (c + 1) % N
        setShow(false)
        setTimeout(() => { setCur(next); setShow(true) }, 200)
        return c
      })
    }, DURATION)
  }, [N])

  useEffect(() => {
    if (!paused) startAuto()
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
      if (progRef.current)  clearInterval(progRef.current)
    }
  }, [paused, startAuto])

  const nav = (fn: () => void) => {
    if (timerRef.current) clearInterval(timerRef.current)
    if (progRef.current)  clearInterval(progRef.current)
    fn()
    if (!paused) startAuto()
  }

  const slide = SLIDES[cur] as Slide
  const isDark = slide.layout === 'img-full'

  /* Arrow / counter style adapts to slide darkness */
  const arrowBg     = isDark ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.88)'
  const arrowBorder = isDark ? 'rgba(255,255,255,0.14)' : `1px solid ${C.border}`
  const arrowColor  = isDark ? C.white : C.midnight
  const counterBg   = isDark ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.80)'
  const counterClr  = isDark ? C.white : C.midnight
  const counterSub  = isDark ? 'rgba(255,255,255,0.36)' : C.text3
  const dotTrack    = isDark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.13)'

  return (
    <section style={{ background: C.white }}>

      {/* ══ BANNER ════════════════════════════════════════════ */}
      <div
        style={{ maxWidth: 1240, margin: '0 auto', padding: '12px 0 0' }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div style={{
          position:     'relative',
          height:        'auto',
          minHeight:     400,
          borderRadius:  16,
          overflow:     'hidden',
          background:    slide.bg,
          transition:   'background 0.32s ease',
          border:       `1px solid ${C.border}`,
        }}>

          {/* ── Slide content ── */}
          <div style={{
            position:   'absolute',
            inset:       0,
            opacity:     show ? 1 : 0,
            transition: 'opacity 0.20s ease',
          }}>
            {slide.layout === 'img-left'   && <SlideImgLeft   s={slide} />}
            {slide.layout === 'img-center' && <SlideImgCenter s={slide} />}
            {slide.layout === 'img-right'  && <SlideImgRight  s={slide} />}
            {slide.layout === 'img-full'   && <SlideImgFull   s={slide} />}
          </div>

          {/* ── Prev arrow ── */}
          <button
            onClick={() => nav(goPrev)}
            aria-label="Previous slide"
            style={{
              position: 'absolute', top: '50%', left: 14,
              transform: 'translateY(-50%)', zIndex: 20,
              width: 38, height: 38, borderRadius: '50%',
              background: arrowBg,
              border: `1px solid ${arrowBorder}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: isDark ? 'none' : '0 1px 6px rgba(0,0,0,0.09)',
            }}
          >
            <ChevronLeft size={16} color={arrowColor} strokeWidth={2.2} />
          </button>

          {/* ── Next arrow ── */}
          <button
            onClick={() => nav(goNext)}
            aria-label="Next slide"
            style={{
              position: 'absolute', top: '50%', right: 14,
              transform: 'translateY(-50%)', zIndex: 20,
              width: 38, height: 38, borderRadius: '50%',
              background: arrowBg,
              border: `1px solid ${arrowBorder}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: isDark ? 'none' : '0 1px 6px rgba(0,0,0,0.09)',
            }}
          >
            <ChevronRight size={16} color={arrowColor} strokeWidth={2.2} />
          </button>

          {/* ── Dots ── */}
          <div style={{
            position: 'absolute', bottom: 18, left: '50%',
            transform: 'translateX(-50%)', zIndex: 20,
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => nav(() => goTo(i))}
                aria-label={`Go to slide ${i + 1}`}
                style={{
                  position: 'relative',
                  width:     i === cur ? 28 : 7,
                  height:    7,
                  borderRadius: 4,
                  background: dotTrack,
                  border: 'none', cursor: 'pointer',
                  padding: 0, overflow: 'hidden',
                  transition: 'width 0.26s ease',
                  flexShrink: 0,
                }}
              >
                {i === cur && (
                  <span style={{
                    position: 'absolute', inset: 0,
                    borderRadius: 4,
                    /* Always saffron fill */
                    background: C.saffron,
                    transformOrigin: 'left',
                    transform: `scaleX(${progress / 100})`,
                    transition: paused ? 'none' : 'transform 0.04s linear',
                  }} />
                )}
              </button>
            ))}
          </div>

          {/* ── Slide counter ── */}
          <div style={{
            position: 'absolute', top: 16, right: 60,
            zIndex: 20,
            background: counterBg,
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : C.border}`,
            borderRadius: 99,
            padding: '4px 12px',
            display: 'flex', alignItems: 'center', gap: 3,
          }}>
            <span style={{
              fontFamily: 'var(--font-poppins), sans-serif',
              fontSize: 12, fontWeight: 700, color: counterClr,
            }}>
              {String(cur + 1).padStart(2, '0')}
            </span>
            <span style={{
              fontFamily: 'var(--font-poppins), sans-serif',
              fontSize: 11, color: counterSub,
            }}>
              /{String(N).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* ── Trust strip ── */}
        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'center', flexWrap: 'wrap',
          gap: 8, padding: '14px 0 18px',
        }}>
          {TRUST.map(({ Icon, label }) => (
            <div key={label} style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              /* --c-bg */
              background:   C.bg,
              /* --c-border */
              border:       `1px solid ${C.border}`,
              borderRadius:  8,
              padding:      '6px 14px',
            }}>
              {/* Icon always saffron */}
              <Icon size={13} color={C.saffron} strokeWidth={2} style={{ flexShrink: 0 }} />
              <span style={{
                fontFamily: 'var(--font-poppins), sans-serif',
                fontSize: 12, fontWeight: 500,
                /* --c-text-2 */
                color: C.text2,
              }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ══ MINI BANNERS ══════════════════════════════════════ */}
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 20px 52px' }}>

        {/* Row label */}
        <div style={{
          display: 'flex', alignItems: 'center',
          gap: 12, marginBottom: 14,
        }}>
          <span style={{
            fontFamily: 'var(--font-poppins), sans-serif',
            fontSize: 11, fontWeight: 700,
            letterSpacing: '2px', textTransform: 'uppercase',
            /* --c-text-3 */
            color: C.text3, whiteSpace: 'nowrap',
          }}>
            Top Picks
          </span>
          {/* --c-border divider */}
          <div style={{ flex: 1, height: 1, background: C.border }} />
          <Link href="/shop" style={{
            fontFamily: 'var(--font-poppins), sans-serif',
            fontSize: 12, fontWeight: 600,
            /* --c-saffron */
            color: C.saffron,
            textDecoration: 'none',
            display: 'flex', alignItems: 'center', gap: 4,
            whiteSpace: 'nowrap',
          }}>
            View all <ArrowRight size={12} />
          </Link>
        </div>

        {/* 4-col grid */}
        <div
          className="lm-mini-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}
        >
          {MINI.map((card, i) => (
            <Link
              key={i}
              href={card.href}
              style={{
                borderRadius:   14,
                overflow:       'hidden',
                textDecoration: 'none',
                display:        'flex',
                flexDirection:  'column',
                background:      card.bg,
                /* All cards use --c-border */
                border:         '1px solid rgba(255,255,255,0.08)',
                minHeight:       178,
              }}
            >
              {/* Photo */}
              <div style={{
                position: 'relative', height: 108, flexShrink: 0,
                /* --c-bg for image area */
                background: C.bg,
              }}>
                <Image
                  src={card.img} alt={card.title}
                  fill style={{ objectFit: 'cover' }} unoptimized
                />
              </div>

              {/* Text */}
              <div style={{
                padding: '12px 14px 14px', flex: 1,
                display: 'flex', flexDirection: 'column', gap: 4,
              }}>
                {/* Eyebrow — always saffron */}
                <span style={{
                  fontFamily: 'var(--font-poppins), sans-serif',
                  fontSize: 9, fontWeight: 700,
                  letterSpacing: '1.8px', textTransform: 'uppercase',
                  color: C.saffron,
                }}>
                  {card.label}
                </span>

                <p style={{
                  fontFamily: 'var(--font-poppins), sans-serif',
                  fontSize: 13, fontWeight: 700,
                  color: card.text,
                  lineHeight: 1.25, margin: 0,
                  whiteSpace: 'pre-line',
                }}>
                  {card.title}
                </p>

                <div style={{
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: 'auto', paddingTop: 8,
                }}>
                  {/* Price — always saffron */}
                  <span style={{
                    fontFamily: 'var(--font-poppins), sans-serif',
                    fontSize: 12, fontWeight: 700,
                    color: C.saffron,
                  }}>
                    {card.price}
                  </span>
                  <ArrowRight size={13} color={C.saffron} style={{ flexShrink: 0 }} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

    </section>
  )
}

/* ═══════════════════════════════════════════════════════════
   LAYOUT 1 — IMAGE LEFT · TEXT RIGHT
   ─────────────────────────────────────────────────────────
   bg: --c-bg #F7F7F9
   Left half: product photo, bg tinted with saffron at 6% opacity
   Right half: TextBlock (light mode)
   Divider: 1px --c-border between columns
═══════════════════════════════════════════════════════════ */
function SlideImgLeft({ s }: { s: Slide }) {
  return (
    <>
      <div className="slide-img-left" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', height: '100%' }}>

        {/* Image column — saffron tint bg at low opacity */}
        <div style={{
          position: 'relative',
          /* #E8931A at 6% = rgba(232,147,26,0.06) */
          background: 'rgba(232,147,26,0.06)',
        }}>
          <Image
            src={s.img} alt={s.line1} fill
            style={{ objectFit: 'contain', padding: '24px' }}
            priority unoptimized
          />
        </div>

        {/* Text column */}
        <div style={{
          padding: '0 24px 0 20px',
          borderLeft: `1px solid ${C.border}`,
          display: 'flex',
          alignItems: 'center',
        }}>
          <TextBlock s={s} />
        </div>
      </div>
    </>
  )
}

/* ═══════════════════════════════════════════════════════════
   LAYOUT 2 — IMAGE · CENTER TEXT · IMAGE
   ─────────────────────────────────────────────────────────
   bg: --c-saffron-bg #FFF4E0
   Product images flank a frosted --c-white center column
   Center column background: rgba(255,255,255,0.70)
   Borders: --c-border
═══════════════════════════════════════════════════════════ */
function SlideImgCenter({ s }: { s: Slide }) {
  return (
    <>
      <div className="slide-img-center" style={{ display: 'grid', gridTemplateColumns: '1fr 290px 1fr', height: '100%' }}>

        {/* Left image */}
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <Image
            src={s.img} alt={s.line1} fill
            style={{ objectFit: 'contain', padding: '20px' }}
            priority unoptimized
          />
        </div>

        {/* Center text — translucent white panel */}
        <div style={{
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          textAlign: 'center',
          padding: '24px 16px',
          /* White at 70% over saffron-bg creates a warm frosted look */
          background: 'rgba(255,255,255,0.70)',
          borderLeft:  `1px solid ${C.border}`,
          borderRight: `1px solid ${C.border}`,
        }}>
          {/* Eyebrow */}
          <span style={{
            ...F.eyebrow, fontSize: 8,
            color: C.saffron, marginBottom: 10,
          }}>
            {s.eyebrow}
          </span>

          {/* H1 */}
          <h2 style={{ margin: '0 0 10px' }}>
            <span style={{ ...F.h1, fontSize: 'clamp(22px,4vw,36px)', color: C.text }}>
              {s.line1}
            </span>
            <span style={{ ...F.h1, fontSize: 'clamp(22px,4vw,36px)', color: C.saffron }}>
              {s.line2}
            </span>
          </h2>

          {/* Price */}
          <p style={{ ...F.price, fontSize: 16, color: C.text, marginBottom: 8 }}>
            {s.price}
          </p>

          {/* Sub */}
          <p style={{ ...F.sub, fontSize: 12, color: C.text2, marginBottom: 16, maxWidth: 200 }}>
            {s.sub}
          </p>

          {/* CTA */}
          <Link href={s.ctaTo} style={{
            display: 'inline-flex', alignItems: 'center', gap: 7,
            background: C.saffron, color: C.white,
            fontFamily: 'var(--font-poppins), sans-serif', fontSize: 12, fontWeight: 700,
            height: 40, padding: '0 16px', borderRadius: 10,
            textDecoration: 'none', marginBottom: 8,
            justifyContent: 'center', width: '100%',
          }}>
            {s.cta} <ArrowRight size={12} />
          </Link>

          <Link href={s.ghostTo} style={{
            fontFamily: 'var(--font-poppins), sans-serif', fontSize: 11, fontWeight: 500,
            color: C.text2, textDecoration: 'none',
            borderBottom: `1.5px solid ${C.border2}`, paddingBottom: 1,
          }}>
            {s.ghost}
          </Link>
        </div>

        {/* Right image */}
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <Image
            src={s.img2 || s.img} alt={s.line2} fill
            style={{ objectFit: 'contain', padding: '20px' }} unoptimized
          />
        </div>
      </div>
    </>
  )
}

/* ═══════════════════════════════════════════════════════════
   LAYOUT 3 — TEXT LEFT · IMAGE RIGHT
   ─────────────────────────────────────────────────────────
   bg: --c-bg-2 #EEEEEF
   TextBlock (light mode) left, product photo right
   Image bg: saffron tint at 6% opacity
   Divider: --c-border
═══════════════════════════════════════════════════════════ */
function SlideImgRight({ s }: { s: Slide }) {
  return (
    <>
      <div className="slide-img-right" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', height: '100%' }}>

        {/* Text column */}
        <div style={{ 
          padding: '0 20px 0 24px',
          display: 'flex',
          alignItems: 'center',
        }}>
          <TextBlock s={s} />
        </div>

        {/* Image column */}
        <div style={{
          position: 'relative',
          background: 'rgba(232,147,26,0.06)',
          borderLeft: `1px solid ${C.border}`,
        }}>
          <Image
            src={s.img} alt={s.line1} fill
            style={{ objectFit: 'contain', padding: '24px' }}
            priority unoptimized
          />
        </div>
      </div>
    </>
  )
}

/* ═══════════════════════════════════════════════════════════
   LAYOUT 4 — FULL PHOTO BACKGROUND · TEXT OVERLAY
   ─────────────────────────────────────────────────────────
   bg: --c-midnight #0D0D1A
   Photo covers 100%, gradient left → transparent right
   Text left column, photo breathes on right
   TextBlock (dark mode) — white text + saffron accent
═══════════════════════════════════════════════════════════ */
function SlideImgFull({ s }: { s: Slide }) {
  return (
    <>
      <div className="slide-img-full" style={{ position: 'relative', height: '100%', overflow: 'hidden' }}>

        {/* Full photo */}
        <Image
          src={s.img} alt={s.line1} fill
          style={{ objectFit: 'cover', objectPosition: 'center 35%' }}
          priority unoptimized
        />

        {/* Gradient overlay — midnight left, fades to transparent */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 1,
          /* Uses --c-midnight rgb values: 13,13,26 */
          background: 'linear-gradient(90deg, rgba(13,13,26,0.88) 0%, rgba(13,13,26,0.55) 52%, rgba(13,13,26,0.00) 100%)',
        }} />

        {/* Text sits over gradient */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 2,
          padding: '20px',
          display: 'flex',
          alignItems: 'center',
        }}>
          <div style={{ maxWidth: '100%' }}>
            <TextBlock s={s} dark />
          </div>
        </div>
      </div>
    </>
  )
}
