// FILE: components/product/ImageGallery.tsx
'use client'
import { useState } from 'react'
import Image from 'next/image'

interface Props {
  images: string[]
  productName: string
}

export default function ImageGallery({ images, productName }: Props) {
  const [activeIdx, setActiveIdx] = useState(0)

  // Use the provided array or fallback to a single placeholder element for safety
  const safeImages = images && images.length > 0 ? images : ['https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=95&fm=png']

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-6 items-start w-full">
      {/* Thumbnails Strip */}
      <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 scrollbar-hide w-full lg:w-[80px] flex-shrink-0">
        {safeImages.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIdx(idx)}
            className={`w-16 h-16 flex-shrink-0 bg-bg rounded-md flex items-center justify-center border-2 transition-colors ${activeIdx === idx ? 'border-midnight' : 'border-transparent hover:border-border-2'}`}
          >
            <Image 
              src={img} 
              alt={`${productName} thumbnail ${idx + 1}`} 
              width={48} 
              height={48} 
              className="object-contain w-3/4 h-3/4"
              unoptimized
            />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="flex-1 w-full rounded-2xl aspect-square flex items-center justify-center relative overflow-hidden border border-gray-100 dark:border-gray-800 bg-[var(--c-bg)]">
        <Image
          src={safeImages[activeIdx]}
          alt={productName}
          fill
          className="object-contain p-8"
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          unoptimized
        />
      </div>
    </div>
  )
}