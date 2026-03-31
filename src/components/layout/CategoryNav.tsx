'use client'
import { useState, useRef }       from 'react'
import Link                        from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import {
  Smartphone, Apple, Monitor, Headphones,
  Watch, Tablet, Package, ChevronDown, Zap,
} from 'lucide-react'

/*
  ─────────────────────────────────────────────────────────
  COLOR TOKENS — 100% from globals.css :root
    --c-midnight   #0D0D1A   → active text, dropdown shadow
    --c-saffron    #E8931A   → active border, badge, icons
    --c-saffron-bg #FFF4E0   → dropdown item hover bg
    --c-saffron-bd #F5C978   → dropdown item hover border
    --c-white      #FFFFFF   → nav bg, dropdown bg
    --c-bg         #F7F7F9   → dropdown section bg
    --c-text       #0D0D1A   → primary text
    --c-text-2     #4A4A5A   → secondary text, idle nav links
    --c-text-3     #9090A0   → tertiary, category count
    --c-border     #E8E8EE   → bottom border, dropdown border
  ─────────────────────────────────────────────────────────
*/

/* ── Nav item definitions with dropdown data ───────────── */
interface SubItem { label: string; href: string; tag?: 'new' | 'sale' }
interface NavItem {
  label:    string
  href:     string
  icon:     React.ElementType
  dropdown?: {
    sections: { heading: string; items: SubItem[] }[]
  }
}

const NAV: NavItem[] = [
  {
    label: 'Smartphones',
    href:  '/shop',
    icon:  Smartphone,
    dropdown: {
      sections: [
        {
          heading: 'By Brand',
          items: [
            { label: 'Apple iPhone',     href: '/shop?brand=Apple'   },
            { label: 'Samsung Galaxy',   href: '/shop?brand=Samsung' },
            { label: 'Xiaomi',           href: '/shop?brand=Xiaomi'  },
            { label: 'Oppo',             href: '/shop?brand=Oppo'    },
            { label: 'OnePlus',          href: '/shop?brand=OnePlus' },
            { label: 'Realme',           href: '/shop?brand=Realme'  },
          ],
        },
        {
          heading: 'By Price',
          items: [
            { label: 'Under Rs. 50,000',  href: '/shop?max=50000'   },
            { label: 'Rs. 50K – 100K',    href: '/shop?min=50000&max=100000' },
            { label: 'Rs. 100K – 200K',   href: '/shop?min=100000&max=200000' },
            { label: 'Above Rs. 200,000', href: '/shop?min=200000'  },
          ],
        },
        {
          heading: 'Featured',
          items: [
            { label: 'New Arrivals',      href: '/shop?sort=new',    tag: 'new' },
            { label: 'Best Sellers',      href: '/shop?sort=popular'             },
            { label: 'On Sale',           href: '/shop?sale=true',   tag: 'sale' },
          ],
        },
      ],
    },
  },
  {
    label: 'Apple',
    href:  '/shop?brand=Apple',
    icon:  Apple,
    dropdown: {
      sections: [
        {
          heading: 'iPhone',
          items: [
            { label: 'iPhone 15 Pro Max', href: '/shop?brand=Apple&model=15promax', tag: 'new' },
            { label: 'iPhone 15 Pro',     href: '/shop?brand=Apple&model=15pro'               },
            { label: 'iPhone 15',         href: '/shop?brand=Apple&model=15'                  },
            { label: 'iPhone 14 Series',  href: '/shop?brand=Apple&model=14'                  },
          ],
        },
        {
          heading: 'iPad & Mac',
          items: [
            { label: 'iPad Pro M4',   href: '/shop?brand=Apple&category=tablets', tag: 'new' },
            { label: 'iPad Air',      href: '/shop?brand=Apple&model=ipadair'                 },
            { label: 'MacBook Air',   href: '/shop?brand=Apple&model=macbookair'              },
            { label: 'MacBook Pro',   href: '/shop?brand=Apple&model=macbookpro'              },
          ],
        },
        {
          heading: 'Audio & Watch',
          items: [
            { label: 'AirPods Pro 2', href: '/shop?brand=Apple&model=airpodspro', tag: 'new' },
            { label: 'AirPods Max',   href: '/shop?brand=Apple&model=airpodsmax'              },
            { label: 'Apple Watch S9',href: '/shop?brand=Apple&category=wearables'            },
          ],
        },
      ],
    },
  },
  {
    label: 'Samsung',
    href:  '/shop?brand=Samsung',
    icon:  Monitor,
    dropdown: {
      sections: [
        {
          heading: 'Galaxy S Series',
          items: [
            { label: 'Galaxy S24 Ultra', href: '/shop?brand=Samsung&model=s24ultra', tag: 'new' },
            { label: 'Galaxy S24+',      href: '/shop?brand=Samsung&model=s24plus'               },
            { label: 'Galaxy S24',       href: '/shop?brand=Samsung&model=s24'                   },
            { label: 'Galaxy S23 Series',href: '/shop?brand=Samsung&model=s23'                   },
          ],
        },
        {
          heading: 'Galaxy A & Z',
          items: [
            { label: 'Galaxy A55 5G',    href: '/shop?brand=Samsung&model=a55',  tag: 'new' },
            { label: 'Galaxy A35 5G',    href: '/shop?brand=Samsung&model=a35'               },
            { label: 'Galaxy Z Fold 5',  href: '/shop?brand=Samsung&model=zfold'             },
            { label: 'Galaxy Z Flip 5',  href: '/shop?brand=Samsung&model=zflip'             },
          ],
        },
        {
          heading: 'Tablets & More',
          items: [
            { label: 'Galaxy Tab S9',    href: '/shop?brand=Samsung&category=tablets' },
            { label: 'Galaxy Buds',      href: '/shop?brand=Samsung&category=audio'   },
            { label: 'Galaxy Watch',     href: '/shop?brand=Samsung&category=wearables' },
          ],
        },
      ],
    },
  },
  {
    label: 'Wearables',
    href:  '/shop?category=wearables',
    icon:  Watch,
    dropdown: {
      sections: [
        {
          heading: 'Smart Watches',
          items: [
            { label: 'Apple Watch Series 9', href: '/shop?category=wearables&brand=Apple' },
            { label: 'Samsung Galaxy Watch',  href: '/shop?category=wearables&brand=Samsung' },
            { label: 'Xiaomi Smart Band',     href: '/shop?category=wearables&brand=Xiaomi'  },
            { label: 'Fitbit Trackers',       href: '/shop?category=wearables'               },
          ],
        },
        {
          heading: 'Shop by Price',
          items: [
            { label: 'Under Rs. 20,000',     href: '/shop?category=wearables&max=20000'  },
            { label: 'Rs. 20K – 60K',         href: '/shop?category=wearables&min=20000&max=60000' },
            { label: 'Above Rs. 60,000',      href: '/shop?category=wearables&min=60000' },
          ],
        },
      ],
    },
  },
  {
    label: 'Audio',
    href:  '/shop?category=audio',
    icon:  Headphones,
    dropdown: {
      sections: [
        {
          heading: 'Earbuds & AirPods',
          items: [
            { label: 'AirPods Pro 2nd Gen', href: '/shop?category=audio&brand=Apple',   tag: 'new' },
            { label: 'AirPods Max',          href: '/shop?category=audio&model=airpodsmax'           },
            { label: 'Samsung Galaxy Buds',  href: '/shop?category=audio&brand=Samsung'              },
            { label: 'Sony WF Series',       href: '/shop?category=audio&brand=Sony'                 },
          ],
        },
        {
          heading: 'Headphones',
          items: [
            { label: 'Sony WH-1000XM5',      href: '/shop?category=audio&model=wh1000xm5' },
            { label: 'JBL Headphones',        href: '/shop?category=audio&brand=JBL'       },
            { label: 'Bose QuietComfort',     href: '/shop?category=audio&brand=Bose'      },
          ],
        },
      ],
    },
  },
  {
    label: 'Tablets',
    href:  '/shop?category=tablets',
    icon:  Tablet,
    dropdown: {
      sections: [
        {
          heading: 'iPad',
          items: [
            { label: 'iPad Pro M4',   href: '/shop?category=tablets&brand=Apple&model=ipadpro', tag: 'new' },
            { label: 'iPad Air M2',   href: '/shop?category=tablets&brand=Apple&model=ipadair'             },
            { label: 'iPad 10th Gen', href: '/shop?category=tablets&brand=Apple&model=ipad10'              },
          ],
        },
        {
          heading: 'Android Tablets',
          items: [
            { label: 'Samsung Galaxy Tab S9', href: '/shop?category=tablets&brand=Samsung' },
            { label: 'Xiaomi Pad 6',           href: '/shop?category=tablets&brand=Xiaomi'  },
          ],
        },
      ],
    },
  },
  {
    label: 'Accessories',
    href:  '/shop?category=accessories',
    icon:  Package,
    dropdown: {
      sections: [
        {
          heading: 'Protection',
          items: [
            { label: 'Phone Cases',        href: '/shop?category=accessories&sub=cases'   },
            { label: 'Screen Protectors',  href: '/shop?category=accessories&sub=screen'  },
            { label: 'Waterproof Cases',   href: '/shop?category=accessories&sub=waterproof' },
          ],
        },
        {
          heading: 'Charging',
          items: [
            { label: 'MagSafe Chargers',   href: '/shop?category=accessories&sub=magsafe' },
            { label: 'Power Banks',        href: '/shop?category=accessories&sub=powerbank' },
            { label: 'Wireless Chargers',  href: '/shop?category=accessories&sub=wireless' },
            { label: 'Cables & Adapters',  href: '/shop?category=accessories&sub=cables'   },
          ],
        },
      ],
    },
  },
]

/* ── Active link detection ──────────────────────────────── */
function useIsActive(href: string): boolean {
  const pathname     = usePathname()
  const searchParams = useSearchParams()
  const brand    = searchParams.get('brand')
  const category = searchParams.get('category')

  if (href === '/')       return pathname === '/'
  if (href === '/about')  return pathname === '/about'
  if (href === '/shop')   return pathname === '/shop' && !brand && !category

  if (href.includes('brand=')) {
    const b = new URL(href, 'http://x').searchParams.get('brand')
    return pathname === '/shop' && brand === b
  }
  if (href.includes('category=')) {
    const c = new URL(href, 'http://x').searchParams.get('category')
    return pathname === '/shop' && category === c
  }
  return false
}

/* ── Tag badge ──────────────────────────────────────────── */
function Tag({ type }: { type: 'new' | 'sale' }) {
  return (
    <span style={{
      display:        'inline-block',
      fontFamily:     'Sora, sans-serif',
      fontSize:        8,
      fontWeight:      700,
      textTransform:  'uppercase',
      letterSpacing:  '0.5px',
      padding:        '1px 5px',
      borderRadius:    3,
      lineHeight:      1.5,
      background:      type === 'new' ? '#0D0D1A' : '#E02020',
      color:           '#FFFFFF',
      marginLeft:      4,
      verticalAlign:  'middle',
    }}>
      {type}
    </span>
  )
}

/* ── Single nav item with optional dropdown ─────────────── */
function NavItem({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false)
  const ref             = useRef<HTMLDivElement>(null)
  const active          = useIsActive(item.href)
  const Icon            = item.icon
  const hasDropdown     = !!item.dropdown

  return (
    <div
      ref={ref}
      style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center' }}
      onMouseEnter={() => hasDropdown && setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Top-level link */}
      <Link
        href={item.href}
        style={{
          display:       'flex',
          alignItems:    'center',
          gap:            5,
          height:        '100%',
          padding:       '0 2px',
          fontFamily:    'DM Sans, sans-serif',
          fontSize:       13,
          fontWeight:     active ? 600 : 500,
          color:          active ? '#0D0D1A' : '#4A4A5A',
          textDecoration: 'none',
          whiteSpace:    'nowrap',
          borderBottom:  `2px solid ${active ? '#E8931A' : 'transparent'}`,
          position:      'relative',
          top:            1,          // sits on the nav bottom border
          transition:    'color 0.14s, border-color 0.14s',
        }}
        onMouseEnter={e => {
          if (!active) (e.currentTarget as HTMLElement).style.color = '#0D0D1A'
        }}
        onMouseLeave={e => {
          if (!active) (e.currentTarget as HTMLElement).style.color = '#4A4A5A'
        }}
      >
        <Icon size={13} style={{
          color:       active ? '#E8931A' : 'currentColor',
          flexShrink:  0,
          transition: 'color 0.14s',
        }} />
        {item.label}
        {hasDropdown && (
          <ChevronDown
            size={11}
            style={{
              color:     '#9090A0',
              transform: open ? 'rotate(180deg)' : 'rotate(0)',
              transition:'transform 0.18s',
              marginLeft: 1,
            }}
          />
        )}
      </Link>

      {/* ── DROPDOWN ─────────────────────────────────── */}
      {hasDropdown && open && (
        <div
          style={{
            position:   'absolute',
            top:        '100%',
            left:       '50%',
            transform:  'translateX(-50%)',
            zIndex:      500,
            marginTop:   6,
            /* --c-white */
            background: '#FFFFFF',
            border:     '1px solid #E8E8EE',
            borderRadius: 14,
            padding:    '20px 24px',
            boxShadow:  '0 8px 32px rgba(13,13,26,0.12), 0 2px 8px rgba(13,13,26,0.06)',
            display:    'flex',
            gap:         28,
            minWidth:    460,
          }}
        >
          {item.dropdown!.sections.map((section, si) => (
            <div key={si} style={{ minWidth: 130, flex: 1 }}>
              {/* Section heading */}
              <p style={{
                fontFamily:    'Sora, sans-serif',
                fontSize:       9,
                fontWeight:     700,
                textTransform: 'uppercase',
                letterSpacing: '1.8px',
                /* --c-text-3 */
                color:          '#9090A0',
                marginBottom:   10,
                paddingBottom:  6,
                borderBottom:  '1px solid #E8E8EE',
              }}>
                {section.heading}
              </p>

              {/* Items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {section.items.map(sub => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={() => setOpen(false)}
                    style={{
                      display:        'flex',
                      alignItems:     'center',
                      padding:        '6px 8px',
                      borderRadius:    7,
                      fontFamily:     'DM Sans, sans-serif',
                      fontSize:        13,
                      fontWeight:      500,
                      /* --c-text */
                      color:          '#0D0D1A',
                      textDecoration: 'none',
                      whiteSpace:     'nowrap',
                    }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLElement
                      /* --c-saffron-bg on hover */
                      el.style.background = '#FFF4E0'
                      el.style.color      = '#0D0D1A'
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLElement
                      el.style.background = 'transparent'
                      el.style.color      = '#0D0D1A'
                    }}
                  >
                    {sub.label}
                    {sub.tag && <Tag type={sub.tag} />}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   MAIN EXPORT
═══════════════════════════════════════════════════════════ */
import { Suspense } from 'react'

function CategoryNavContent() {
  return (
    <>
      {/* ── DESKTOP NAV (md and up) ── */}
      <nav
        style={{
          position:   'sticky',
          top:         64,          // sits below Navbar (64px height on mobile, 72px on desktop)
          zIndex:      998,
          /* --c-white */
          background: '#FFFFFF',
          borderBottom:'1px solid #E8E8EE',
        }}
        className="hidden md:block"
      >
        <div
          className="lm-container"
          style={{ height: 46, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
        >
          {/* ── Nav links ── */}
          <div style={{
            display:    'flex',
            alignItems: 'center',
            height:     '100%',
            gap:         4,
            overflowX: 'auto',
            flex:        1,
          }}
            className="scrollbar-hide"
          >
            {NAV.map(item => (
              <NavItem key={item.label} item={item} />
            ))}
          </div>

          {/* ── Flash Sale pill ── */}
          <Link
            href="/shop?sale=true"
            style={{
              display:        'inline-flex',
              alignItems:     'center',
              gap:             5,
              flexShrink:      0,
              marginLeft:      16,
              /* --c-saffron */
              background:     '#E8931A',
              color:          '#FFFFFF',
              fontFamily:     'Sora, sans-serif',
              fontSize:        10,
              fontWeight:      700,
              textTransform:  'uppercase',
              letterSpacing:  '0.8px',
              padding:        '5px 14px',
              borderRadius:    99,
              textDecoration: 'none',
              whiteSpace:     'nowrap',
            }}
            onMouseEnter={e => {
              /* --c-saffron-d on hover */
              (e.currentTarget as HTMLElement).style.background = '#C97A0F'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = '#E8931A'
            }}
          >
            <Zap size={10} style={{ flexShrink: 0 }} />
            Flash Sale
          </Link>
        </div>
      </nav>

      {/* ── MOBILE CATEGORY SCROLL (below md) ── */}
      <nav
        style={{
          position:   'sticky',
          top:         64,
          zIndex:      998,
          background: '#FFFFFF',
          borderBottom: '1px solid #E8E8EE',
        }}
        className="md:hidden"
      >
        <div style={{ display: 'flex', overflowX: 'auto', gap: '0', padding: '0 16px', scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          <style>{`
            nav::-webkit-scrollbar { display: none; }
          `}</style>
          {NAV.map((item, idx) => {
            const Icon = item.icon
            const isActive = useIsActive(item.href)
            return (
              <Link
                key={item.label}
                href={item.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '12px 14px',
                  flexShrink: 0,
                  whiteSpace: 'nowrap',
                  fontFamily: 'var(--font-poppins), sans-serif',
                  fontSize: '13px',
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? '#0D0D1A' : '#4A4A5A',
                  textDecoration: 'none',
                  borderBottom: isActive ? '2px solid #E8931A' : '2px solid transparent',
                  transition: 'color 0.14s, border-color 0.14s',
                }}
              >
                <Icon size={14} style={{ color: isActive ? '#E8931A' : 'currentColor', flexShrink: 0 }} />
                {item.label}
              </Link>
            )
          })}
          {/* Flash Sale pill for mobile */}
          <Link
            href="/shop?sale=true"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              flexShrink: 0,
              padding: '12px 14px',
              background: '#E8931A',
              color: '#FFFFFF',
              fontFamily: 'var(--font-poppins), sans-serif',
              fontSize: '12px',
              fontWeight: 700,
              borderRadius: '8px',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
              marginLeft: '8px',
            }}
          >
            <Zap size={12} style={{ flexShrink: 0 }} />
            Sale
          </Link>
        </div>
      </nav>
    </>
  )
}

export default function CategoryNav() {
  return (
    <Suspense fallback={<div style={{ height: 46 }}>Loading...</div>}>
      <CategoryNavContent />
    </Suspense>
  )
}

