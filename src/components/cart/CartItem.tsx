// FILE: components/cart/CartItem.tsx
'use client'
import Image from 'next/image'
import Link from 'next/link'
import { Trash2 } from 'lucide-react'
import { CartItem as CartItemType } from '@/types'
import { useCart } from '@/context/CartContext'
import QuantityStepper from '@/components/ui/QuantityStepper'
import { useToast } from '@/components/ui/ToastProvider'

interface Props { item: CartItemType }

export default function CartItem({ item }: Props) {
  const { updateQty, removeFromCart } = useCart()
  const { showToast } = useToast()

  const handleRemove = () => {
    removeFromCart(item.id)
    showToast({
      title: 'Removed from cart',
      sub: item.name,
      type: 'info'
    })
  }

  // Create sub-variants string
  const v = item.selectedVariant
  const variantStr = [v?.storage, v?.ram, v?.color].filter(Boolean).join(' • ')

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 p-6 border border-border rounded-md bg-white mb-4">
      
      <div className="w-[100px] h-[100px] bg-bg rounded-md flex items-center justify-center p-4 relative flex-shrink-0 border border-border">
        <Image 
          src={item.image}
          alt={item.name}
          fill
          className="object-contain p-2"
          unoptimized
        />
      </div>

      <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between w-full">
        <div className="mb-4 sm:mb-0">
          <Link href={`/product/${item.id}`} className="font-poppins text-[16px] font-bold text-text hover:text-midnight transition-colors line-clamp-2 mb-1">
            {item.name}
          </Link>
          {variantStr && (
            <p className="font-poppins text-[13px] text-text-3 font-medium">
              {variantStr}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-6 sm:w-1/2">
          <QuantityStepper 
            value={item.qty} 
            onChange={(val) => updateQty(item.id, val)} 
          />
          <div className="text-right">
            <p className="font-poppins text-[16px] font-bold text-text">
              Rs. {(item.price * item.qty).toLocaleString()}
            </p>
          </div>
          <button 
            onClick={handleRemove}
            className="w-10 h-10 flex items-center justify-center rounded-sm text-text-3 hover:text-red hover:bg-bg transition-colors"
            title="Remove item"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
      
    </div>
  )
}