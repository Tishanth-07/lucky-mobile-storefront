'use client'

import Link from 'next/link'
import { Facebook, Instagram, MessageCircle, Youtube, MapPin, Phone, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--c-midnight)', width: '100%' }}>
      {/* 3px saffron accent line */}
      <div style={{ width: '100%', height: '3px', backgroundColor: 'var(--c-saffron)' }} />

      {/* Main 4-col grid */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '48px 16px 0 16px' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4" style={{ gap: '32px' }}>
          {/* Column 1 — Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 0 }}>
              <span style={{ fontFamily: 'var(--font-poppins), sans-serif', fontSize: '22px', fontWeight: 700, color: 'var(--c-white)' }}>lucky</span>
              <span style={{ fontFamily: 'var(--font-poppins), sans-serif', fontSize: '22px', fontWeight: 700, color: 'var(--c-saffron)' }}>mobile</span>
              <span style={{ fontFamily: 'var(--font-poppins), sans-serif', fontSize: '22px', fontWeight: 700, color: 'rgba(255,255,255,0.50)' }}>.lk</span>
            </div>
            <p style={{ fontFamily: 'var(--font-poppins), sans-serif', fontSize: '13px', fontWeight: 400, color: 'rgba(255,255,255,0.50)', maxWidth: '240px', lineHeight: 1.65, marginTop: '14px' }}>
              Jaffna's most trusted premium mobile store since 2010. TRCSL approved partner offering 100% genuine devices with official warranty.
            </p>
            <div style={{ display: 'flex', flexDirection: 'row', gap: '10px', marginTop: '22px' }}>
              <button className="footer-social-btn" style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'rgba(255,255,255,0.50)', transition: 'color 0.15s ease, border-color 0.15s ease' }}>
                <Facebook size={15} />
              </button>
              <button className="footer-social-btn" style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'rgba(255,255,255,0.50)', transition: 'color 0.15s ease, border-color 0.15s ease' }}>
                <Instagram size={15} />
              </button>
              <button className="footer-social-btn" style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'rgba(255,255,255,0.50)', transition: 'color 0.15s ease, border-color 0.15s ease' }}>
                <MessageCircle size={15} />
              </button>
              <button className="footer-social-btn" style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'rgba(255,255,255,0.50)', transition: 'color 0.15s ease, border-color 0.15s ease' }}>
                <Youtube size={15} />
              </button>
            </div>
          </div>

          {/* Column 2 — Company */}
          <div>
            <span className="footer-section-heading">COMPANY</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              <Link href="/about" className="footer-link">About Us</Link>
              <Link href="/contact" className="footer-link">Contact Us</Link>
              <Link href="/shop" className="footer-link">Shop Products</Link>
              <Link href="/profile" className="footer-link">My Account</Link>
              <Link href="#" className="footer-link">Bonus Program</Link>
              <Link href="#" className="footer-link">Gift Cards</Link>
            </div>
          </div>

          {/* Column 3 — Support */}
          <div>
            <span className="footer-section-heading">ASSISTANCE</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              <Link href="/profile/orders" className="footer-link">Find an Order</Link>
              <Link href="#" className="footer-link">Terms of Delivery</Link>
              <Link href="#" className="footer-link">Exchange & Returns</Link>
              <Link href="#" className="footer-link">Guarantee</Link>
              <Link href="#" className="footer-link">FAQ</Link>
              <Link href="#" className="footer-link">Terms of Use</Link>
            </div>
          </div>

          {/* Column 4 — Visit Us */}
          <div>
            <span className="footer-section-heading">VISIT US</span>
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '10px', marginBottom: '14px' }}>
              <MapPin size={15} style={{ color: 'var(--c-saffron)', flexShrink: 0, marginTop: '1px' }} />
              <span style={{ fontFamily: 'var(--font-poppins), sans-serif', fontSize: '13px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.55 }}>145A Hospital Road, Jaffna, Sri Lanka</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '10px', marginBottom: '14px' }}>
              <Phone size={15} style={{ color: 'var(--c-saffron)', flexShrink: 0, marginTop: '1px' }} />
              <span style={{ fontFamily: 'var(--font-poppins), sans-serif', fontSize: '13px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.55 }}>+94 77 194 3443</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '10px', marginBottom: '14px' }}>
              <Clock size={15} style={{ color: 'var(--c-saffron)', flexShrink: 0, marginTop: '1px' }} />
              <span style={{ fontFamily: 'var(--font-poppins), sans-serif', fontSize: '13px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.55 }}>Open daily 9:00 AM – 8:00 PM</span>
            </div>
            
            <Link href="https://wa.me/94771943443" target="_blank" className="hover-bg-whatsapp" style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '8px', 
              width: '100%', 
              height: '44px', 
              backgroundColor: 'var(--c-whatsapp)', 
              color: 'var(--c-white)', 
              fontFamily: 'var(--font-poppins), sans-serif', 
              fontSize: '14px', 
              fontWeight: 700, 
              borderRadius: '10px', 
              textDecoration: 'none', 
              border: 'none', 
              marginTop: '20px',
              transition: 'background-color 0.15s ease'
            }}>
              <MessageCircle size={16} />
              WhatsApp Now
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', marginTop: '48px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 40px', display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <span style={{ fontFamily: 'var(--font-poppins), sans-serif', fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>
            © 2025 LuckyMobile.lk — All Rights Reserved
          </span>
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
            {['VISA', 'MASTER', 'AMEX', 'PAYHERE'].map((badge) => (
              <span key={badge} style={{ 
                fontFamily: 'var(--font-poppins), sans-serif', 
                fontSize: '11px', 
                fontWeight: 700, 
                color: 'rgba(255,255,255,0.50)', 
                padding: '5px 10px', 
                backgroundColor: 'rgba(255,255,255,0.06)', 
                border: '1px solid rgba(255,255,255,0.12)', 
                borderRadius: '6px' 
              }}>
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}