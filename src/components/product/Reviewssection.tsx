// FILE: components/product/ReviewsSection.tsx
import Image from 'next/image'
import { Star } from 'lucide-react'

const reviews = [
  {
    id: 1,
    name: 'Grace Carey',
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=grace',
    rating: 5,
    date: '18 January 2025',
    text: "I was a bit nervous to be buying a phone here, but couldn't be happier with my purchase! I bought an Unlocked iPhone in excellent condition. It was super easy to set up and looks great. Highly recommended!",
  },
  {
    id: 2,
    name: 'Ronald Richards',
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=ronald',
    rating: 4,
    date: '17 January 2025',
    text: "This phone is durable and fast. Plus all the new iPhones have a C port which was a huge selling point. The battery life is phenomenal.",
  },
  {
    id: 3,
    name: 'Darcy King',
    avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=darcy',
    rating: 5,
    date: '10 January 2025',
    text: "I might be the only one to say this but I love the camera layout. Everything is incredibly sharp. Came in great condition and exactly as described.",
  }
]

export default function ReviewsSection() {
  return (
    <div className="bg-white border border-border rounded-md p-8 md:p-12 mb-12">
      <div className="flex flex-col md:flex-row items-start justify-between mb-10 gap-6 border-b border-border pb-8">
        <div>
          <h2 className="font-poppins text-[24px] font-bold text-text mb-2">Customer Reviews</h2>
          <p className="font-poppins text-[14px] text-text-2">Honest feedback from our verified buyers.</p>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="font-poppins text-[48px] font-bold text-text leading-none">4.8</div>
          <div>
            <div className="flex items-center gap-1 mb-1 text-saffron">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < 4 ? "currentColor" : "none"} />)}
            </div>
            <p className="font-poppins text-[13px] text-text-2 font-medium">Based on 325 reviews</p>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {reviews.map((r, i) => (
          <div key={r.id} className={`${i !== reviews.length - 1 ? 'border-b border-border pb-8' : ''}`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <Image 
                  src={r.avatar} 
                  alt={r.name} 
                  width={44} 
                  height={44} 
                  className="rounded-full bg-bg border border-border" 
                  unoptimized 
                />
                <div>
                  <p className="font-poppins text-[15px] font-bold text-text">{r.name}</p>
                  <p className="font-poppins text-[12px] text-text-3">{r.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-saffron">
                {[...Array(r.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
            </div>
            <p className="font-poppins text-[14px] text-text-2 leading-relaxed">
              "{r.text}"
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}