// FILE: components/ui/Breadcrumb.tsx
'use client'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

interface Item { label: string; href?: string }

export default function Breadcrumb({ items }: { items: Item[] }) {
  return (
    <nav className="flex items-center gap-2 flex-wrap mb-8">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-2">
          {i > 0 && <ChevronRight size={14} className="text-text-3" />}
          {item.href ? (
            <Link 
              href={item.href} 
              className="font-poppins text-[13px] text-text-3 hover:text-text transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-poppins text-[13px] font-medium text-text">
              {item.label}
            </span>
          )}
        </div>
      ))}
    </nav>
  )
}