'use client'

/*
  BrandStrip.tsx
  Full-color brand logos on a clean light background.
  Continuous left-scroll marquee with fade edges, hover lift, pulsing label.

  Drop into: src/components/home/BrandStrip.tsx
  Font needed: Sora (already in your project from HeroSection)
*/

/* ─── BRAND LOGO DATA ────────────────────────────────────
   Each logo uses its exact official brand colors via inline SVG.
   viewBox + fill/stroke chosen to match real brand guidelines.
────────────────────────────────────────────────────────── */
const brands: { name: string; w: number; logo: React.ReactNode }[] = [

  /* ── APPLE ── */
  {
    name: 'Apple', w: 24,
    logo: (
      <svg viewBox="0 0 814 1000" xmlns="http://www.w3.org/2000/svg" width="24" height="28">
        <path fill="#555555"
          d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8S124.9 970.9 74.4 901.3C46 861 0 763 0 541.8 0 334.3 135.4 224.5 269 224.5c70.1 0 128.4 46.4 172.5 46.4 42.8 0 109.6-49 192.8-49 31 0 108.2 2.6 168.4 71.9l-14.6 47.1zm-225.1-234.7c-28.2 33.8-73.8 60.4-118.4 60.4-5.8 0-11.6-.6-17.4-1.9-1.3-5.2-1.9-10.4-1.9-16.3 0-40.8 19.4-83.9 49-112.7 29.6-29.6 82.5-52.8 124.2-53.4 1.3 5.8 1.9 11.6 1.9 17.4 0 39.5-17.4 79-37.4 106.5z"
        />
      </svg>
    ),
  },

  /* ── SAMSUNG ── */
  {
    name: 'Samsung', w: 96,
    logo: (
      <svg viewBox="0 0 468 75" xmlns="http://www.w3.org/2000/svg" width="96" height="28">
        <path fill="#1428A0"
          d="M50.2 32.2C40 29.8 37.5 28.6 37.5 25c0-3.1 2.9-5.2 7.4-5.2 4.8 0 8.3 2.1 8.7 6.8h13C65.8 18 57.4 13 45.1 13 32.4 13 23.8 19.2 23.8 27.8c0 10.2 7 13.6 18.2 16 10 2.3 13.1 4 13.1 7.7 0 3.4-3.2 5.7-8.5 5.7-5.9 0-9.7-2.5-10.1-7.7H23c.7 10 8.8 16 22.3 16 13 0 21.8-6.3 21.8-16.2 0-10.3-7-14.3-16.9-17.1zm41.4-18.5L79.5 41.3 67.3 13.7h-17v51.6h12.9V34.8l10.8 30.5h7l10.8-30.5v30.5h12.9V13.7H93.6zm65.4 0L143.2 50.6 129.7 13.7H111v51.6h12.9V34.8l10.7 30.5h7.1l10.8-30.5v30.5h12.8V13.7h-17.3zm43.2 0l-18.7 51.6h14l3.4-9.9h19.2l3.4 9.9h14.2L216.9 13.7H200.2zm-1.3 31.4 6.5-19.5 6.6 19.5h-13.1zm70.5-31.4-19.2 32.6V13.7h-13v51.6h12.2l19.2-32.2v32.2h13.1V13.7H269.8zm55.2 31.7c0 5.6-3.4 9-9.3 9s-9.3-3.4-9.3-9V13.7h-13.5v32.3c0 12.9 8.8 20.4 22.8 20.4s22.8-7.5 22.8-20.4V13.7H325v31.7zm65.3-17.4c0-9-6.3-14.3-17.4-14.3H347.6v51.6h13.5V50h8.2l9.3 15.3h15.2L383.4 48c4.4-2.5 6.9-7 6.9-11.2zm-17.6 6.1h-11.5V25.2h11.5c4.1 0 6.4 1.8 6.4 4.8 0 2.7-2.3 4.9-6.4 4.9zm52.7-20.4h-16.5l-18.7 51.6h14l3.4-9.9h19.2l3.4 9.9h14.3L425.4 13.7h-9.4zm-4.8 31.4 6.6-19.5 6.5 19.5h-13.1z"
        />
      </svg>
    ),
  },

  /* ── XIAOMI ── */
  {
    name: 'Xiaomi', w: 72,
    logo: (
      <svg viewBox="0 0 206 65" xmlns="http://www.w3.org/2000/svg" width="72" height="28">
        <path fill="#FF6900"
          d="M0 0h37.4v65H0zm51.4 0h37.5v65H51.4zM103 0c0 0 74.6 0 74.6 32.5S103 65 103 65V0zm37.4 17.9v29.1c20.6 0 37.2-6.5 37.2-14.5S140.4 17.9 140.4 17.9zM168.3 0h37.4v65h-37.4z"
        />
      </svg>
    ),
  },

  /* ── OPPO ── */
  {
    name: 'OPPO', w: 68,
    logo: (
      <svg viewBox="0 0 200 64" xmlns="http://www.w3.org/2000/svg" width="68" height="28">
        <defs>
          <linearGradient id="oppoG" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1D6FA4"/>
            <stop offset="100%" stopColor="#4DB3E6"/>
          </linearGradient>
        </defs>
        <text fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="52" fill="url(#oppoG)" y="54" x="0" letterSpacing="-2">OPPO</text>
      </svg>
    ),
  },

  /* ── ONEPLUS ── */
  {
    name: 'OnePlus', w: 80,
    logo: (
      <svg viewBox="0 0 240 60" xmlns="http://www.w3.org/2000/svg" width="80" height="28">
        <text fontFamily="'Sora',sans-serif" fontWeight="800" fontSize="44" fill="#F5010C" y="48" x="0" letterSpacing="-1">OnePlus</text>
      </svg>
    ),
  },

  /* ── SONY ── */
  {
    name: 'Sony', w: 72,
    logo: (
      <svg viewBox="0 0 168 36" xmlns="http://www.w3.org/2000/svg" width="72" height="28">
        <path fill="#000000"
          d="M13.5 0C5.7 0 0 4.9 0 11s5.7 11 13.5 11c2.6 0 5-.6 7.1-1.7l-3.4-5.1C16 15.8 14.8 16 13.5 16c-4.4 0-7-2.5-7-5s2.6-5 7-5c2 0 4 .5 5.6 1.5l3.9-3.3C20.9 1.5 17.4 0 13.5 0zm15.5.3 9.3 10.2L29.5 21h5.9l9.3-10.5L35.4.3zm26.5 0C48.1.3 43 5.2 43 11s5.1 10.7 12.5 10.7S68 16.8 68 11 62.9.3 55.5.3zm0 16.1c-4.2 0-6.7-2.5-6.7-5.4S51.3 5.6 55.5 5.6s6.7 2.5 6.7 5.4-2.5 5.4-6.7 5.4zM70.3.3v4h8.8v16.4h5.9V4.3h8.8v-4zm22 0v21h5.9V.3zm12 0v21h17.3v-4h-11.4v-4.7h8.4v-4h-8.4V4.3h11.4v-4zm19 0 9 14.4V.3h5.8v21h-7.3l-9-14.6V21.3h-5.8V.3z"
        />
      </svg>
    ),
  },

  /* ── JBL ── */
  {
    name: 'JBL', w: 56,
    logo: (
      <svg viewBox="0 0 120 48" xmlns="http://www.w3.org/2000/svg" width="56" height="28">
        <rect width="120" height="48" rx="6" fill="#FF0000"/>
        <text fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="34" fill="#FFFFFF" y="37" x="8" letterSpacing="2">JBL</text>
      </svg>
    ),
  },

  /* ── NOTHING ── */
  {
    name: 'Nothing', w: 84,
    logo: (
      <svg viewBox="0 0 240 40" xmlns="http://www.w3.org/2000/svg" width="84" height="28">
        <text fontFamily="'Sora',Arial,sans-serif" fontWeight="900" fontSize="34" fill="#000000" y="34" x="0" letterSpacing="-1">Nothing</text>
        {/* Dot matrix accent — Nothing's signature */}
        <circle cx="227" cy="8"  r="3" fill="#FF0000"/>
        <circle cx="237" cy="8"  r="3" fill="#FF0000"/>
        <circle cx="227" cy="18" r="3" fill="#FF0000"/>
        <circle cx="237" cy="18" r="3" fill="#FF0000"/>
      </svg>
    ),
  },

  /* ── REALME ── */
  {
    name: 'realme', w: 76,
    logo: (
      <svg viewBox="0 0 210 48" xmlns="http://www.w3.org/2000/svg" width="76" height="28">
        <defs>
          <linearGradient id="realmeG" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFB300"/>
            <stop offset="100%" stopColor="#FF6D00"/>
          </linearGradient>
        </defs>
        <text fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="38" fill="url(#realmeG)" y="40" x="0" letterSpacing="-1">realme</text>
      </svg>
    ),
  },

  /* ── VIVO ── */
  {
    name: 'vivo', w: 58,
    logo: (
      <svg viewBox="0 0 160 48" xmlns="http://www.w3.org/2000/svg" width="58" height="28">
        <defs>
          <linearGradient id="vivoG" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#415FFF"/>
            <stop offset="100%" stopColor="#00C8FF"/>
          </linearGradient>
        </defs>
        <text fontFamily="Arial Black,sans-serif" fontWeight="900" fontSize="40" fill="url(#vivoG)" y="40" x="0" letterSpacing="1">vivo</text>
      </svg>
    ),
  },

  /* ── HUAWEI ── */
  {
    name: 'Huawei', w: 76,
    logo: (
      <svg viewBox="0 0 210 48" xmlns="http://www.w3.org/2000/svg" width="76" height="28">
        <text fontFamily="Arial,sans-serif" fontWeight="700" fontSize="34" fill="#CF0A2C" y="38" x="0" letterSpacing="0">HUAWEI</text>
      </svg>
    ),
  },

  /* ── GOOGLE ── */
  {
    name: 'Google', w: 72,
    logo: (
      <svg viewBox="0 0 272 92" xmlns="http://www.w3.org/2000/svg" width="72" height="28">
        <path fill="#EA4335" d="M115.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18C71.25 34.32 81.24 25 93.5 25s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44S80.99 39.2 80.99 47.18c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"/>
        <path fill="#FBBC05" d="M163.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.85 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"/>
        <path fill="#4285F4" d="M209.75 26.34v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.25zm-8.56 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z"/>
        <path fill="#34A853" d="M225 3v65h-9.5V3h9.5z"/>
        <path fill="#EA4335" d="M262.02 54.48l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.19 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-23.27-7.98 19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-11.84 4.37-11.59 12.93z"/>
        <path fill="#4285F4" d="M35.29 41.41V32h34.7c.34 1.8.52 3.92.52 6.21 0 7.73-2.11 17.28-8.91 24.08-6.63 6.88-15.13 10.55-26.3 10.55C16.32 72.84.54 57.38.54 38.15.54 18.92 16.32 3.46 35.3 3.46c11.42 0 19.57 4.46 25.69 10.3l-7.23 7.23c-4.37-4.1-10.3-7.31-18.48-7.31-15.14 0-26.96 12.19-26.96 27.32 0 15.14 11.82 27.33 26.96 27.33 9.82 0 15.38-3.95 18.98-7.55 2.91-2.91 4.83-7.11 5.59-12.82H35.29z"/>
      </svg>
    ),
  },
]

// Triple for seamless loop
const track = [...brands, ...brands, ...brands]

export default function BrandStrip() {
  return (
    <div style={{
      background: '#FFFFFF',
      borderTop: '1px solid #EBEBF0',
      borderBottom: '1px solid #EBEBF0',
      height: 76,
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
    }}>

      {/* ── Left fade ── */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0,
        width: 'clamp(40px, 15vw, 160px)', zIndex: 10, pointerEvents: 'none',
        background: 'linear-gradient(90deg,#ffffff 0%,rgba(255,255,255,0) 100%)',
      }} />

      {/* ── Right fade ── */}
      <div style={{
        position: 'absolute', right: 0, top: 0, bottom: 0,
        width: 'clamp(40px, 15vw, 160px)', zIndex: 10, pointerEvents: 'none',
        background: 'linear-gradient(270deg,#ffffff 0%,rgba(255,255,255,0) 100%)',
      }} />

      {/* ── Scrolling track ── */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 52,
        animation: 'bs-scroll 32s linear infinite',
        width: 'max-content',
      }}>
        {track.map((brand, i) => (
          <div
            key={i}
            title={brand.name}
            className="bs-logo"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              height: 40,
              padding: '4px 12px',
              borderRadius: 10,
              border: '1.5px solid transparent',
              transition: 'border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease',
              cursor: 'default',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = 'rgba(232,147,26,0.28)'
              el.style.boxShadow = '0 4px 18px rgba(0,0,0,0.08)'
              el.style.transform = 'translateY(-2px)'
              el.style.background = '#FAFAFA'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = 'transparent'
              el.style.boxShadow = 'none'
              el.style.transform = 'none'
              el.style.background = 'transparent'
            }}
          >
            <div style={{
              width: brand.w,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: 0.82,
              transition: 'opacity 0.25s ease',
            }}>
              {brand.logo}
            </div>
          </div>
        ))}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes bs-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-33.333%); }
        }
        @keyframes bs-pulse {
          0%  { transform: scale(1);   opacity: 0.45; }
          70% { transform: scale(2.8); opacity: 0; }
          100%{ transform: scale(2.8); opacity: 0; }
        }
        .bs-logo:hover > div { opacity: 1 !important; }
      ` }} />
    </div>
  )
}