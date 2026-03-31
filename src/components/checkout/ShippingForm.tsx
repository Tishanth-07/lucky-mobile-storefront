'use client'
import { useState } from 'react'
import { Plus, Pencil, X } from 'lucide-react'
import { ShippingInfo } from '@/types'

interface Props { onComplete: (info: ShippingInfo) => void; initial?: ShippingInfo }

const mockAddresses = [
  {
    id: 1,
    label: 'Home',
    name: 'Nishan Raj',
    address: '145A, Hospital Road',
    city: 'Jaffna',
    district: 'Jaffna',
    phone: '+94 77 194 3443',
  },
  {
    id: 2,
    label: 'Office',
    name: 'Nishan Raj',
    address: '22, KKS Road',
    city: 'Jaffna',
    district: 'Jaffna',
    phone: '+94 77 194 3443',
  },
]

const districts = [
  'Ampara','Anuradhapura','Badulla','Batticaloa','Colombo','Galle','Gampaha',
  'Hambantota','Jaffna','Kalutara','Kandy','Kegalle','Kilinochchi','Kurunegala',
  'Mannar','Matale','Matara','Monaragala','Mullaitivu','Nuwara Eliya',
  'Polonnaruwa','Puttalam','Ratnapura','Trincomalee','Vavuniya',
]

export default function ShippingForm({ onComplete, initial }: Props) {
  const [selected, setSelected] = useState(1)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<ShippingInfo>(
    initial || { fullName: '', phone: '', address: '', addressLine2: '', city: '', district: '', note: '' }
  )
  const [errors, setErrors] = useState<Partial<Record<keyof ShippingInfo, string>>>({})

  const validate = () => {
    const e: Partial<Record<keyof ShippingInfo, string>> = {}
    if (!form.fullName.trim())  e.fullName  = 'Required'
    if (!form.phone.trim())     e.phone     = 'Required'
    if (!form.address.trim())   e.address   = 'Required'
    if (!form.city.trim())      e.city      = 'Required'
    if (!form.district.trim())  e.district  = 'Required'
    setErrors(e)
    return !Object.keys(e).length
  }

  const handleNext = () => {
    if (showForm) {
      if (!validate()) return
      onComplete(form)
    } else {
      const addr = mockAddresses.find(a => a.id === selected)!
      onComplete({ fullName: addr.name, phone: addr.phone, address: addr.address, city: addr.city, district: addr.district, note: '' })
    }
  }

  return (
    <div>
      <h2 className="text-[20px] font-bold mb-6" style={{ fontFamily: 'var(--font-poppins), sans-serif', color: 'var(--c-text)' }}>
        Select Address
      </h2>

      {!showForm ? (
        <>
          <div className="space-y-3 mb-6">
            {mockAddresses.map(addr => (
              <label
                key={addr.id}
                className="flex items-start gap-4 p-5 rounded-[12px] cursor-pointer transition-all"
                style={{
                  background: selected === addr.id ? 'var(--c-bg)' : 'var(--c-white)',
                  border: `1.5px solid ${selected === addr.id ? 'var(--c-border-2)' : 'var(--c-border)'}`,
                }}
              >
                {/* Radio */}
                <div
                  className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all"
                  style={{
                    borderColor: selected === addr.id ? 'var(--c-midnight)' : 'var(--c-border-2)',
                  }}
                >
                  {selected === addr.id && (
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--c-midnight)' }} />
                  )}
                </div>
                <input type="radio" className="sr-only" checked={selected === addr.id} onChange={() => setSelected(addr.id)} />

                {/* Address details */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[14px] font-semibold" style={{ color: 'var(--c-text)' }}>{addr.name}</span>
                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded-[4px] uppercase"
                      style={{ background: 'var(--c-midnight)', color: '#fff' }}
                    >
                      {addr.label}
                    </span>
                  </div>
                  <p className="text-[13px]" style={{ color: 'var(--c-text-2)' }}>
                    {addr.address}, {addr.city}, {addr.district}
                  </p>
                  <p className="text-[13px]" style={{ color: 'var(--c-text-3)' }}>{addr.phone}</p>
                </div>

                {/* Edit / Delete */}
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button className="btn-icon w-8 h-8" aria-label="Edit"><Pencil size={14} /></button>
                  <button className="btn-icon w-8 h-8" aria-label="Remove"><X size={14} /></button>
                </div>
              </label>
            ))}
          </div>

          {/* Add New Address — Figma dashed row with + */}
          <button
            onClick={() => setShowForm(true)}
            className="w-full flex flex-col items-center gap-2 py-5 transition-all"
            style={{ border: '1.5px dashed var(--c-border-2)', borderRadius: '12px', background: 'transparent' }}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: 'var(--c-midnight)', color: '#fff' }}
            >
              <Plus size={16} />
            </div>
            <span className="text-[14px] font-medium" style={{ color: 'var(--c-text-2)' }}>Add New Address</span>
          </button>
        </>
      ) : (
        /* New address form */
        <div
          className="rounded-[12px] p-6"
          style={{ border: '1.5px solid var(--c-border)', background: 'var(--c-white)' }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { key: 'fullName',     label: 'Full Name',     ph: 'Your full name',        span: 2 },
              { key: 'phone',        label: 'Phone',         ph: '+94 7X XXX XXXX',       span: 2 },
              { key: 'address',      label: 'Street Address',ph: 'Street address',        span: 2 },
              { key: 'addressLine2', label: 'Address Line 2',ph: 'Apartment, suite…',     span: 2, opt: true },
            ].map((f: any) => (
              <div key={f.key} className={f.span === 2 ? 'md:col-span-2' : ''}>
                <label className="form-label">{f.label}{f.opt && <span style={{ color: 'var(--c-text-3)', textTransform: 'none', fontWeight: 400 }}> (optional)</span>}</label>
                <input
                  className="form-input"
                  style={errors[f.key as keyof ShippingInfo] ? { borderColor: 'var(--c-red)' } : {}}
                  value={String((form as any)[f.key] || '')}
                  onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  placeholder={f.ph}
                />
                {errors[f.key as keyof ShippingInfo] && <p className="text-[12px] mt-1" style={{ color: 'var(--c-red)' }}>{errors[f.key as keyof ShippingInfo]}</p>}
              </div>
            ))}
            <div>
              <label className="form-label">City</label>
              <input className="form-input" style={errors.city ? { borderColor: 'var(--c-red)' } : {}} value={form.city} onChange={e => setForm(p => ({ ...p, city: e.target.value }))} placeholder="City" />
              {errors.city && <p className="text-[12px] mt-1" style={{ color: 'var(--c-red)' }}>{errors.city}</p>}
            </div>
            <div>
              <label className="form-label">District</label>
              <select className="form-input" style={errors.district ? { borderColor: 'var(--c-red)' } : {}} value={form.district} onChange={e => setForm(p => ({ ...p, district: e.target.value }))}>
                <option value="">Select district</option>
                {districts.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
              {errors.district && <p className="text-[12px] mt-1" style={{ color: 'var(--c-red)' }}>{errors.district}</p>}
            </div>
            <div className="md:col-span-2">
              <label className="form-label">Note <span style={{ color: 'var(--c-text-3)', textTransform: 'none', fontWeight: 400 }}>(optional)</span></label>
              <textarea className="form-input h-24 py-3" value={form.note || ''} onChange={e => setForm(p => ({ ...p, note: e.target.value }))} placeholder="Delivery instructions…" />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={() => setShowForm(false)} className="btn-outline flex-1" style={{ height: 48 }}>Cancel</button>
            <button onClick={() => { if (validate()) { setShowForm(false) } }} className="btn-dark flex-1" style={{ height: 48 }}>Save Address</button>
          </div>
        </div>
      )}

      {/* Back / Next row */}
      <div className="flex gap-3 mt-8 justify-end">
        <button onClick={() => {}} className="btn-outline" style={{ minWidth: 140, height: 52 }}>Back</button>
        <button onClick={handleNext} className="btn-dark" style={{ minWidth: 140, height: 52 }}>Next</button>
      </div>
    </div>
  )
}