'use client'
import { useState } from 'react'

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
}) {
  return (
    <label className="flex items-center justify-between gap-4 cursor-pointer py-1">
      <span className="text-[14px]" style={{ color: 'var(--c-text-2)' }}>{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className="relative flex-shrink-0 rounded-full transition-all duration-200"
        style={{
          width:      40,
          height:     22,
          background: checked ? 'var(--c-saffron)' : 'var(--c-border-2)',
        }}
      >
        <span
          className="absolute top-[3px] rounded-full bg-white shadow-sm transition-transform duration-200"
          style={{
            width:     16,
            height:    16,
            left:      3,
            transform: checked ? 'translateX(18px)' : 'translateX(0)',
          }}
        />
      </button>
    </label>
  )
}

export default function SettingsTab() {
  const [emailUpdates, setEmailUpdates]     = useState(true)
  const [smsUpdates, setSmsUpdates]         = useState(false)
  const [whatsappUpdates, setWhatsappUpdates] = useState(true)

  return (
    <div className="space-y-5">
      <h2
        className="text-[20px] font-bold"
        style={{ fontFamily: 'var(--font-poppins), sans-serif', color: 'var(--c-text)' }}
      >
        Account Settings
      </h2>

      {/* Profile details */}
      <div
        className="rounded-[12px] p-6"
        style={{ background: 'var(--c-white)', border: '1.5px solid var(--c-border)' }}
      >
        <h3
          className="text-[15px] font-semibold mb-5"
          style={{ fontFamily: 'var(--font-poppins), sans-serif', color: 'var(--c-text)' }}
        >
          Profile
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: 'First Name', value: 'Nishan',                key: 'fn' },
            { label: 'Last Name',  value: 'Raj',                   key: 'ln' },
            { label: 'Email',      value: 'nishan@luckymobile.lk', key: 'em' },
            { label: 'Phone',      value: '+94 77 194 3443',        key: 'ph' },
          ].map(f => (
            <div key={f.key}>
              <label className="form-label">{f.label}</label>
              <input className="form-input" defaultValue={f.value} />
            </div>
          ))}
        </div>
      </div>

      {/* Password */}
      <div
        className="rounded-[12px] p-6"
        style={{ background: 'var(--c-white)', border: '1.5px solid var(--c-border)' }}
      >
        <h3
          className="text-[15px] font-semibold mb-5"
          style={{ fontFamily: 'var(--font-poppins), sans-serif', color: 'var(--c-text)' }}
        >
          Change Password
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: 'Current Password', ph: '••••••••', key: 'cp' },
            { label: 'New Password',     ph: '••••••••', key: 'np' },
          ].map(f => (
            <div key={f.key}>
              <label className="form-label">{f.label}</label>
              <input className="form-input" type="password" placeholder={f.ph} />
            </div>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <div
        className="rounded-[12px] p-6"
        style={{ background: 'var(--c-white)', border: '1.5px solid var(--c-border)' }}
      >
        <h3
          className="text-[15px] font-semibold mb-5"
          style={{ fontFamily: 'var(--font-poppins), sans-serif', color: 'var(--c-text)' }}
        >
          Notifications
        </h3>
        <div className="space-y-4">
          <Toggle
            checked={emailUpdates}
            onChange={setEmailUpdates}
            label="Email updates about new arrivals"
          />
          <div className="border-t" style={{ borderColor: 'var(--c-border)' }} />
          <Toggle
            checked={smsUpdates}
            onChange={setSmsUpdates}
            label="SMS delivery and order updates"
          />
          <div className="border-t" style={{ borderColor: 'var(--c-border)' }} />
          <Toggle
            checked={whatsappUpdates}
            onChange={setWhatsappUpdates}
            label="WhatsApp promotions and offers"
          />
        </div>
      </div>

      <button className="btn-dark" style={{ height: 48, minWidth: 160 }}>
        Save Changes
      </button>
    </div>
  )
}