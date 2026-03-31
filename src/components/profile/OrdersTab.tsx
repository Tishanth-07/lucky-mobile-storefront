// FILE: components/profile/OrdersTab.tsx
'use client'
import { useState } from 'react'
import { Eye, Clock, CheckCircle, Package } from 'lucide-react'

// Mock Data
const mockOrders = [
  { id: 'LM-24901', date: 'Oct 15, 2025', items: 2, total: 345000, status: 'Processing' },
  { id: 'LM-23844', date: 'Sep 22, 2025', items: 1, total: 295000, status: 'Delivered' },
  { id: 'LM-23012', date: 'Aug 05, 2025', items: 3, total: 45000, status: 'Delivered' },
]

export default function OrdersTab() {
  const [filter, setFilter] = useState('All')

  const getStatusColor = (s: string) => {
    switch (s.toLowerCase()) {
      case 'processing': return 'bg-saffron-bg text-[#9A5A00] border border-saffron-bd'
      case 'shipped': return 'bg-blue-50 text-blue-700 border border-blue-200'
      case 'delivered': return 'bg-green/10 text-green border border-green/20'
      case 'cancelled': return 'bg-red/10 text-red border border-red/20'
      default: return 'bg-bg text-text-2 border border-border'
    }
  }

  const getStatusIcon = (s: string) => {
    switch(s.toLowerCase()) {
      case 'processing': return <Clock size={14} />
      case 'delivered': return <CheckCircle size={14} />
      default: return <Package size={14} />
    }
  }

  const filtered = filter === 'All' ? mockOrders : mockOrders.filter(o => o.status === filter)

  return (
    <div>
      <h2 className="font-poppins text-[22px] font-bold text-text mb-6">Order History</h2>
      
      {/* Filters */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
        {['All', 'Processing', 'Delivered', 'Cancelled'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 font-poppins text-[13px] rounded-sm transition-colors border ${filter === f ? 'bg-midnight text-white border-midnight font-bold' : 'bg-white text-text-2 border-border hover:border-border-2'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-12 bg-bg border border-border rounded-md">
            <Package size={32} className="mx-auto text-text-3 mb-4" />
            <h3 className="font-poppins text-[16px] font-bold text-text mb-2">No orders found</h3>
            <p className="font-poppins text-[14px] text-text-2">You haven't placed any orders with this status yet.</p>
          </div>
        ) : (
          filtered.map(order => (
            <div key={order.id} className="bg-white border border-border rounded-md p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-border-2 transition-colors">
              
              <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="font-poppins text-[11px] font-bold uppercase tracking-widest text-text-3 mb-1">Order ID</p>
                  <p className="font-poppins text-[14px] font-bold text-text">{order.id}</p>
                </div>
                <div>
                  <p className="font-poppins text-[11px] font-bold uppercase tracking-widest text-text-3 mb-1">Date</p>
                  <p className="font-poppins text-[14px] text-text-2">{order.date}</p>
                </div>
                <div>
                  <p className="font-poppins text-[11px] font-bold uppercase tracking-widest text-text-3 mb-1">Items</p>
                  <p className="font-poppins text-[14px] text-text-2">{order.items} Items</p>
                </div>
                <div>
                  <p className="font-poppins text-[11px] font-bold uppercase tracking-widest text-text-3 mb-1">Total</p>
                  <p className="font-poppins text-[14px] font-bold text-text">Rs. {order.total.toLocaleString()}</p>
                </div>
              </div>

              <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-border">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 font-poppins text-[12px] font-bold uppercase tracking-widest rounded-sm ${getStatusColor(order.status)}`}>
                  {getStatusIcon(order.status)} {order.status}
                </span>
                <button className="text-midnight hover:text-saffron transition-colors" title="View details">
                  <Eye size={20} />
                </button>
              </div>

            </div>
          ))
        )}
      </div>
    </div>
  )
}