'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Check, CreditCard, QrCode, Building, Truck, MessageCircle, Percent } from 'lucide-react'
import { useCart } from '@/context/CartContext'

const steps = [
  { n: 1, label: 'Delivery' },
  { n: 2, label: 'Payment' },
  { n: 3, label: 'Confirm' },
]

const paymentMethods = [
  { id: 'card', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, Amex', icon: CreditCard },
  { id: 'lankaqr', label: 'Lanka QR', sub: 'Scan with any Sri Lankan bank app', icon: QrCode },
  { id: 'bank', label: 'Bank Transfer', sub: 'Sampath · BOC · HNB · Commercial · People\'s · Seylan', icon: Building },
  { id: 'cod', label: 'Cash on Delivery', sub: 'Pay when your phone arrives · Jaffna only', icon: Truck },
  { id: 'whatsapp', label: 'WhatsApp Order', sub: 'Confirm via WhatsApp and pay on delivery', icon: MessageCircle },
  { id: 'instalment', label: '0% Instalment', sub: 'Split into 3, 6, 12, or 24 months · 0% interest', icon: Percent },
]

const banks = ['Sampath', 'BOC', 'HNB', 'Commercial', "People's", 'Seylan']
const instalmentMonths = [3, 6, 12, 24]

export default function CheckoutPage() {
  const { cart, cartTotal } = useCart()
  const [step, setStep] = useState(1)
  const [payment, setPayment] = useState('card')
  const [selectedBank, setSelectedBank] = useState('Sampath')
  const [selectedInstMonth, setSelectedInstMonth] = useState(12)
  const [shippingInfo, setShippingInfo] = useState({
    fullName: '', phone: '', address: '', city: '', district: 'Jaffna', note: '',
  })

  const deliveryFee = cartTotal >= 30000 ? 0 : 500
  const total = cartTotal + deliveryFee
  const instalmentAmount = Math.round(total / selectedInstMonth)

  return (
    <div className="max-w-content mx-auto px-6 py-10">
      {/* Step Progress */}
      <div className="flex items-center justify-center gap-0 mb-12">
        {steps.map((s, i) => (
          <div key={s.n} className="flex items-center">
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono font-bold text-[13px] transition-all ${
                s.n < step ? 'bg-lm-success text-white' : s.n === step ? 'bg-lm-ink text-lm-white' : 'bg-lm-surface text-lm-muted border border-lm-border'
              }`}>
                {s.n < step ? <Check size={14} /> : s.n}
              </div>
              <span className={`font-body font-medium text-[13px] ${
                s.n === step ? 'text-lm-ink' : 'text-lm-muted'
              }`}>
                {s.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`w-16 h-[1px] mx-4 ${s.n < step ? 'bg-lm-ink' : 'bg-lm-border'}`} />
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* Step 1: Shipping */}
          {step === 1 && (
            <div>
              <h2 className="font-display font-bold text-[22px] text-lm-ink mb-6">Delivery Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[12px] font-medium text-lm-muted block mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={shippingInfo.fullName}
                    onChange={e => setShippingInfo(p => ({ ...p, fullName: e.target.value }))}
                    className="w-full bg-lm-surface border border-lm-border rounded-[8px] px-3 py-2.5 text-[14px] outline-none focus:border-lm-ink transition-colors"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-medium text-lm-muted block mb-1.5">Phone</label>
                  <input
                    type="tel"
                    value={shippingInfo.phone}
                    onChange={e => setShippingInfo(p => ({ ...p, phone: e.target.value }))}
                    className="w-full bg-lm-surface border border-lm-border rounded-[8px] px-3 py-2.5 text-[14px] outline-none focus:border-lm-ink transition-colors"
                    placeholder="07X XXX XXXX"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-[12px] font-medium text-lm-muted block mb-1.5">Address</label>
                  <input
                    type="text"
                    value={shippingInfo.address}
                    onChange={e => setShippingInfo(p => ({ ...p, address: e.target.value }))}
                    className="w-full bg-lm-surface border border-lm-border rounded-[8px] px-3 py-2.5 text-[14px] outline-none focus:border-lm-ink transition-colors"
                    placeholder="Street address"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-medium text-lm-muted block mb-1.5">City</label>
                  <input
                    type="text"
                    value={shippingInfo.city}
                    onChange={e => setShippingInfo(p => ({ ...p, city: e.target.value }))}
                    className="w-full bg-lm-surface border border-lm-border rounded-[8px] px-3 py-2.5 text-[14px] outline-none focus:border-lm-ink transition-colors"
                    placeholder="City"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-medium text-lm-muted block mb-1.5">District</label>
                  <select
                    value={shippingInfo.district}
                    onChange={e => setShippingInfo(p => ({ ...p, district: e.target.value }))}
                    className="w-full bg-lm-surface border border-lm-border rounded-[8px] px-3 py-2.5 text-[14px] outline-none focus:border-lm-ink transition-colors"
                  >
                    {['Jaffna', 'Kilinochchi', 'Mullaitivu', 'Vavuniya', 'Colombo', 'Kandy', 'Other'].map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>
              <button
                onClick={() => setStep(2)}
                className="mt-8 bg-lm-ink text-lm-white px-8 py-[14px] rounded-btn font-bold text-[14px] hover:bg-lm-ink/85 transition-colors"
              >
                Continue to Payment →
              </button>
            </div>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <div>
              <h2 className="font-display font-bold text-[22px] text-lm-ink mb-6">How would you like to pay?</h2>
              <div className="flex flex-col gap-3">
                {paymentMethods.map(method => (
                  <div key={method.id}>
                    <button
                      onClick={() => setPayment(method.id)}
                      className={`w-full flex items-center gap-4 p-4 rounded-[12px] border cursor-pointer transition-all text-left ${
                        payment === method.id
                          ? 'border-[2px] border-lm-ink bg-lm-surface'
                          : 'border border-lm-border hover:border-lm-muted'
                      }`}
                    >
                      <method.icon size={20} className={payment === method.id ? 'text-lm-ink' : 'text-lm-muted'} />
                      <div className="flex-1">
                        <p className="text-[14px] font-semibold text-lm-ink">{method.label}</p>
                        <p className="text-[12px] text-lm-muted">{method.sub}</p>
                      </div>
                      {method.id === 'cod' && (
                        <span className="text-[10px] font-bold text-lm-muted">Jaffna only</span>
                      )}
                    </button>

                    {/* Instalment details */}
                    {method.id === 'instalment' && payment === 'instalment' && (
                      <div className="ml-8 mt-3 pt-3 border-t border-lm-border">
                        <p className="text-[12px] font-medium text-lm-muted mb-2">Select bank</p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {banks.map(bank => (
                            <button
                              key={bank}
                              onClick={() => setSelectedBank(bank)}
                              className={`border rounded-[8px] px-3 py-2 text-[12px] font-medium transition-all ${
                                selectedBank === bank
                                  ? 'border-lm-ink bg-lm-ink text-lm-white'
                                  : 'border-lm-border text-lm-muted hover:border-lm-ink'
                              }`}
                            >
                              {bank}
                            </button>
                          ))}
                        </div>
                        <p className="text-[12px] font-medium text-lm-muted mb-2">Duration</p>
                        <div className="flex gap-2 mb-3">
                          {instalmentMonths.map(m => (
                            <button
                              key={m}
                              onClick={() => setSelectedInstMonth(m)}
                              className={`px-4 py-2 rounded-[8px] text-[13px] font-bold transition-all ${
                                selectedInstMonth === m
                                  ? 'bg-lm-accent text-white'
                                  : 'bg-lm-surface text-lm-muted hover:text-lm-ink'
                              }`}
                            >
                              {m}mo
                            </button>
                          ))}
                        </div>
                        <p className="font-mono font-bold text-lm-ink">
                          Monthly payment: Rs. {instalmentAmount.toLocaleString()}/month
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => setStep(1)}
                  className="border-[1.5px] border-lm-border text-lm-ink px-6 py-[14px] rounded-btn font-semibold text-[14px] hover:border-lm-ink transition-all"
                >
                  ← Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="bg-lm-ink text-lm-white px-8 py-[14px] rounded-btn font-bold text-[14px] hover:bg-lm-ink/85 transition-colors"
                >
                  Review Order →
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Confirm */}
          {step === 3 && (
            <div>
              <h2 className="font-display font-bold text-[22px] text-lm-ink mb-6">Confirm Your Order</h2>

              <div className="bg-white rounded-[12px] border border-lm-border p-5 mb-4">
                <h3 className="font-semibold text-[14px] text-lm-ink mb-3">Delivery to</h3>
                <p className="text-[13px] text-lm-muted">{shippingInfo.fullName}</p>
                <p className="text-[13px] text-lm-muted">{shippingInfo.address}, {shippingInfo.city}, {shippingInfo.district}</p>
                <p className="text-[13px] text-lm-muted">{shippingInfo.phone}</p>
              </div>

              <div className="bg-white rounded-[12px] border border-lm-border p-5 mb-4">
                <h3 className="font-semibold text-[14px] text-lm-ink mb-3">Payment</h3>
                <p className="text-[13px] text-lm-muted capitalize">
                  {paymentMethods.find(m => m.id === payment)?.label}
                  {payment === 'instalment' && ` · ${selectedBank} · ${selectedInstMonth} months`}
                </p>
              </div>

              <div className="bg-white rounded-[12px] border border-lm-border p-5 mb-6">
                <h3 className="font-semibold text-[14px] text-lm-ink mb-3">Items ({cart.length})</h3>
                {cart.map((item, i) => (
                  <div key={i} className="flex justify-between py-2 text-[13px]">
                    <span className="text-lm-muted">{item.name} × {item.qty}</span>
                    <span className="font-mono font-medium text-lm-ink">Rs. {(item.price * item.qty).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(2)}
                  className="border-[1.5px] border-lm-border text-lm-ink px-6 py-[14px] rounded-btn font-semibold text-[14px] hover:border-lm-ink transition-all"
                >
                  ← Back
                </button>
                <button className="bg-lm-ink text-lm-white px-8 py-[14px] rounded-btn font-bold text-[14px] hover:bg-lm-ink/85 transition-colors">
                  Place Order →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Side Summary */}
        <div>
          <div className="bg-white rounded-[16px] border border-lm-border p-5 sticky top-[90px]">
            <h3 className="font-display font-bold text-[16px] text-lm-ink mb-4">Summary</h3>
            <div className="flex justify-between py-2 border-b border-lm-border text-[13px]">
              <span className="text-lm-muted">Subtotal</span>
              <span className="font-mono font-medium">Rs. {cartTotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-lm-border text-[13px]">
              <span className="text-lm-muted">Delivery</span>
              <span className={deliveryFee === 0 ? 'text-lm-success font-medium' : 'font-medium'}>
                {deliveryFee === 0 ? 'Free' : `Rs. ${deliveryFee}`}
              </span>
            </div>
            <div className="flex justify-between py-3 border-t-[2px] border-lm-ink mt-2">
              <span className="font-bold text-[15px]">Total</span>
              <span className="font-mono font-bold text-[18px]">Rs. {total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}