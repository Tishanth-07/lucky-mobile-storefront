'use client'
import { useState }    from 'react'
import Image           from 'next/image'
import { Banknote, Building2, CreditCard } from 'lucide-react'
import { PaymentMethod } from '@/types'
import { useCart }     from '@/context/CartContext'

interface Props {
  method:     PaymentMethod
  onChange:   (m: PaymentMethod) => void
  onComplete: () => void
  onBack:     () => void
}

const tabs: { id: PaymentMethod; label: string }[] = [
  { id: 'card', label: 'Credit Card' },
  { id: 'cod',  label: 'Cash on Delivery' },
  { id: 'bank', label: 'Bank Transfer' },
]

export default function PaymentForm({ method, onChange, onComplete, onBack }: Props) {
  const { cart } = useCart()

  const [cardName, setCardName] = useState('')
  const [cardNum,  setCardNum]  = useState('')
  const [expiry,   setExpiry]   = useState('')
  const [cvv,      setCvv]      = useState('')
  const [sameBilling, setSameBilling] = useState(true)

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const shipping  = subtotal > 10000 ? 0 : 450
  const total     = subtotal + shipping

  const formatCardNum = (val: string) =>
    val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()

  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-8 items-start">

      {/* ══ LEFT: Order Summary panel ════════════════
          Figma: white box, "Summary" heading,
          item rows, address, shipment, totals
      ═════════════════════════════════════════════ */}
      <div
        className="rounded-[12px] p-6"
        style={{ background: 'var(--c-white)', border: '1.5px solid var(--c-border)' }}
      >
        <h3
          className="text-[17px] font-bold mb-5"
          style={{ fontFamily: 'var(--font-poppins), sans-serif', color: 'var(--c-text)' }}
        >
          Summary
        </h3>

        {/* Cart items */}
        <div className="space-y-2.5 mb-5">
          {cart.length === 0 ? (
            <p className="text-[13px]" style={{ color: 'var(--c-text-3)' }}>No items in cart</p>
          ) : (
            cart.slice(0, 5).map(item => (
              <div
                key={`${item.id}-${item.selectedVariant.color}`}
                className="flex items-center gap-3 p-3 rounded-[8px]"
                style={{ background: 'var(--c-bg)' }}
              >
                <div className="w-10 h-10 flex-shrink-0 rounded-[6px] overflow-hidden" style={{ background: 'var(--c-border)' }}>
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={40}
                    height={40}
                    className="w-full h-full object-contain"
                    unoptimized
                  />
                </div>
                <p
                  className="flex-1 text-[13px] font-medium line-clamp-1"
                  style={{ color: 'var(--c-text)' }}
                >
                  {item.name}
                </p>
                <span
                  className="text-[13px] font-bold flex-shrink-0"
                  style={{ fontFamily: 'var(--font-poppins), sans-serif', color: 'var(--c-text)' }}
                >
                  Rs.&nbsp;{(item.price * item.qty).toLocaleString()}
                </span>
              </div>
            ))
          )}
        </div>

        {/* Address & shipment */}
        <div
          className="border-t pt-4 mb-4 space-y-3"
          style={{ borderColor: 'var(--c-border)' }}
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider mb-0.5" style={{ color: 'var(--c-text-3)' }}>
              Address
            </p>
            <p className="text-[13px]" style={{ color: 'var(--c-text)' }}>
              145A Hospital Road, Jaffna, Sri Lanka
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider mb-0.5" style={{ color: 'var(--c-text-3)' }}>
              Shipment method
            </p>
            <p className="text-[13px] font-medium" style={{ color: 'var(--c-text)' }}>
              Free
            </p>
          </div>
        </div>

        {/* Totals */}
        <div
          className="border-t pt-4 space-y-2"
          style={{ borderColor: 'var(--c-border)' }}
        >
          <div className="flex justify-between text-[13px]">
            <span style={{ color: 'var(--c-text-2)' }}>Subtotal</span>
            <span style={{ color: 'var(--c-text)' }}>Rs. {subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-[13px]">
            <span style={{ color: 'var(--c-text-2)' }}>Estimated Tax</span>
            <span style={{ color: 'var(--c-text)' }}>Rs. 0</span>
          </div>
          <div className="flex justify-between text-[13px]">
            <span style={{ color: 'var(--c-text-2)' }}>Estimated shipping &amp; Handling</span>
            <span style={{ color: shipping === 0 ? 'var(--c-green)' : 'var(--c-text)' }}>
              {shipping === 0 ? 'FREE' : `Rs. ${shipping}`}
            </span>
          </div>
          <div
            className="flex justify-between pt-3 mt-1 border-t text-[15px] font-bold"
            style={{ borderColor: 'var(--c-border)' }}
          >
            <span style={{ color: 'var(--c-text)' }}>Total</span>
            <span style={{ fontFamily: 'var(--font-poppins), sans-serif', color: 'var(--c-text)' }}>
              Rs. {total.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* ══ RIGHT: Payment panel ══════════════════════
          Figma: "Payment" heading,
          Credit Card | PayPal | PayPal Credit tabs,
          dark card visual, form fields, checkbox,
          Back + Pay buttons
      ═════════════════════════════════════════════ */}
      <div>
        <h3
          className="text-[20px] font-bold mb-5"
          style={{ fontFamily: 'var(--font-poppins), sans-serif', color: 'var(--c-text)' }}
        >
          Payment
        </h3>

        {/* Tab bar */}
        <div
          className="flex gap-1 border-b mb-6"
          style={{ borderColor: 'var(--c-border)' }}
        >
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className="px-4 pb-3 text-[13px] transition-all border-b-2 -mb-px"
              style={{
                fontWeight:  method === tab.id ? 700 : 400,
                color:       method === tab.id ? 'var(--c-text)' : 'var(--c-text-3)',
                borderColor: method === tab.id ? 'var(--c-saffron)' : 'transparent',
                fontFamily:  method === tab.id ? 'var(--font-poppins), sans-serif' : 'inherit',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Credit card panel */}
        {method === 'card' && (
          <div>
            {/* Dark card visual — Figma exact */}
            <div
              className="rounded-[14px] p-6 mb-5 relative overflow-hidden"
              style={{ background: 'var(--c-midnight)', minHeight: 140 }}
            >
              {/* Diagonal stripe texture */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'repeating-linear-gradient(125deg, rgba(255,255,255,.025) 0, rgba(255,255,255,.025) 1px, transparent 1px, transparent 60px)',
                }}
              />
              {/* Card chip + tap icons */}
              <div className="flex items-center gap-2 mb-5 relative z-10">
                <div className="w-8 h-6 rounded-[4px] flex items-center justify-center" style={{ background: 'rgba(255,255,255,.18)' }}>
                  <div className="w-4 h-3 rounded-[2px]" style={{ background: 'rgba(255,200,80,.7)' }} />
                </div>
                <div className="flex items-center gap-0.5">
                  {[0,1,2].map(i => (
                    <div
                      key={i}
                      className="rounded-full"
                      style={{
                        width:      i === 1 ? 10 : 8,
                        height:     i === 1 ? 10 : 8,
                        background: 'rgba(255,255,255,.25)',
                        border:     '1px solid rgba(255,255,255,.35)',
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Card number */}
              <p
                className="font-mono text-[18px] tracking-[3px] text-white mb-5 relative z-10"
                style={{ letterSpacing: '0.18em' }}
              >
                {cardNum
                  ? cardNum.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim()
                  : '4085  9536  8475  9530'
                }
              </p>

              {/* Cardholder + Mastercard logo */}
              <div className="flex items-center justify-between relative z-10">
                <p className="text-[13px]" style={{ color: 'rgba(255,255,255,.5)' }}>
                  {cardName || 'Cardholder'}
                </p>
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full opacity-90" style={{ background: '#EB001B', marginRight: -12 }} />
                  <div className="w-8 h-8 rounded-full opacity-90" style={{ background: '#F79E1B' }} />
                </div>
              </div>
            </div>

            {/* Card form fields */}
            <div className="space-y-3">
              <input
                className="form-input"
                placeholder="Cardholder Name"
                value={cardName}
                onChange={e => setCardName(e.target.value)}
              />
              <input
                className="form-input"
                placeholder="Card Number"
                value={cardNum}
                maxLength={19}
                onChange={e => setCardNum(formatCardNum(e.target.value))}
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  className="form-input"
                  placeholder="Exp. Date"
                  value={expiry}
                  maxLength={5}
                  onChange={e => {
                    const v = e.target.value.replace(/\D/g,'').slice(0,4)
                    setExpiry(v.length > 2 ? `${v.slice(0,2)}/${v.slice(2)}` : v)
                  }}
                />
                <input
                  className="form-input"
                  placeholder="CVV"
                  value={cvv}
                  maxLength={4}
                  onChange={e => setCvv(e.target.value.replace(/\D/g,'').slice(0,4))}
                />
              </div>

              {/* Same as billing checkbox */}
              <label className="flex items-center gap-2.5 cursor-pointer py-1">
                <input
                  type="checkbox"
                  checked={sameBilling}
                  onChange={e => setSameBilling(e.target.checked)}
                  className="w-4 h-4 rounded"
                  style={{ accentColor: 'var(--c-midnight)' }}
                />
                <span className="text-[13px]" style={{ color: 'var(--c-text-2)' }}>
                  Same as billing address
                </span>
              </label>
            </div>
          </div>
        )}

        {/* COD panel */}
        {method === 'cod' && (
          <div
            className="p-5 rounded-[12px]"
            style={{ background: 'var(--c-saffron-bg)', border: '1.5px solid var(--c-saffron-bd)' }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-10 h-10 rounded-[10px] flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(22,163,74,.12)' }}
              >
                <Banknote size={20} style={{ color: 'var(--c-green)' }} />
              </div>
              <div>
                <p className="text-[15px] font-semibold" style={{ color: 'var(--c-text)', fontFamily: 'var(--font-poppins), sans-serif' }}>
                  Cash on Delivery
                </p>
                <p className="text-[13px]" style={{ color: 'var(--c-text-2)' }}>
                  Pay in cash when your order arrives.
                </p>
              </div>
            </div>
            <p className="text-[12px] pl-[52px]" style={{ color: 'var(--c-text-3)' }}>
              Our delivery agent will collect payment at your door. Please have exact change ready.
            </p>
          </div>
        )}

        {/* Bank transfer panel */}
        {method === 'bank' && (
          <div
            className="p-5 rounded-[12px]"
            style={{ background: 'var(--c-bg)', border: '1.5px solid var(--c-border)' }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-[10px] flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(13,13,26,.08)' }}
              >
                <Building2 size={20} style={{ color: 'var(--c-text-2)' }} />
              </div>
              <div>
                <p className="text-[15px] font-semibold" style={{ color: 'var(--c-text)', fontFamily: 'var(--font-poppins), sans-serif' }}>
                  Bank Transfer
                </p>
                <p className="text-[13px]" style={{ color: 'var(--c-text-2)' }}>
                  Confirmation within 2 business hours.
                </p>
              </div>
            </div>
            <div
              className="space-y-2 p-4 rounded-[8px] text-[13px]"
              style={{ background: 'var(--c-white)', border: '1px solid var(--c-border)', color: 'var(--c-text-2)' }}
            >
              {[
                { label: 'Account Name', value: 'LuckyMobile (Pvt) Ltd' },
                { label: 'Bank',         value: 'Sampath Bank' },
                { label: 'Account No',   value: '001500100588' },
                { label: 'Branch',       value: 'Jaffna Main Branch' },
              ].map(row => (
                <div key={row.label} className="flex justify-between gap-3">
                  <span style={{ color: 'var(--c-text-3)' }}>{row.label}</span>
                  <span className="font-medium" style={{ color: 'var(--c-text)' }}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Back + Pay/Place Order buttons — Figma exact */}
        <div className="flex gap-3 mt-7">
          <button
            onClick={onBack}
            className="btn-outline flex-1"
            style={{ height: 52, fontSize: 15 }}
          >
            Back
          </button>
          <button
            onClick={onComplete}
            className="btn-dark flex-1"
            style={{ height: 52, fontSize: 15 }}
          >
            {method === 'card' ? 'Pay' : 'Place Order'}
          </button>
        </div>
      </div>
    </div>
  )
}