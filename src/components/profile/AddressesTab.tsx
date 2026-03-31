// FILE: components/profile/AddressesTab.tsx
'use client'
import { useState } from 'react'
import { Plus, Edit2, Trash2, MapPin } from 'lucide-react'

const mockAddresses = [
  { id: 1, type: 'Home', name: 'John Doe', phone: '+94 77 123 4567', street: '45, Main Street', city: 'Jaffna', zip: '40000', isDefault: true },
  { id: 2, type: 'Office', name: 'John Doe', phone: '+94 77 123 4567', street: '12, Hospital Road', city: 'Jaffna', zip: '40000', isDefault: false },
]

export default function AddressesTab() {
  const [addresses] = useState(mockAddresses)

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-baseline sm:items-center justify-between gap-4 mb-8">
        <h2 className="font-poppins text-[22px] font-bold text-text">Saved Addresses</h2>
        <button className="flex items-center gap-2 bg-midnight text-white px-5 py-2.5 rounded-sm font-poppins text-[13px] font-bold hover:bg-[#1E1E38] transition-colors">
          <Plus size={16} /> Add New Address
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {addresses.map(addr => (
          <div key={addr.id} className="bg-white border border-border rounded-md p-6 relative flex flex-col hover:border-border-2 transition-colors">
            
            {addr.isDefault && (
              <span className="absolute top-6 right-6 font-poppins text-[11px] font-bold uppercase tracking-widest text-[#9A5A00] bg-saffron-bg px-2 py-1 rounded-sm">
                Default
              </span>
            )}
            
            <div className="flex items-center gap-2 mb-4">
              <MapPin size={18} className="text-text-3" />
              <span className="font-poppins text-[16px] font-bold text-text">{addr.type}</span>
            </div>

            <div className="space-y-1 mb-6 flex-1">
              <p className="font-poppins text-[15px] font-bold text-text mb-2">{addr.name}</p>
              <p className="font-poppins text-[14px] text-text-2">{addr.street}</p>
              <p className="font-poppins text-[14px] text-text-2">{addr.city}, {addr.zip}</p>
              <p className="font-poppins text-[14px] text-text-2 mt-2">{addr.phone}</p>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-border">
              <button className="flex items-center gap-1.5 font-poppins text-[13px] font-bold text-text hover:text-saffron transition-colors">
                <Edit2 size={14} /> Edit
              </button>
              <button className="flex items-center gap-1.5 font-poppins text-[13px] font-bold text-text-3 hover:text-red transition-colors">
                <Trash2 size={14} /> Delete
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  )
}