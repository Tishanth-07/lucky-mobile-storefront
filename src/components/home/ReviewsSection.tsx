'use client'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { fadeInUp, staggerContainer } from '@/lib/animations'

const reviews = [
  { name: 'Arun K.', rating: 5, product: 'iPhone 17 Pro Max · JA', text: 'Amazing camera quality. JA variant works perfectly in Jaffna. Lucky Mobile price was the best I found island-wide.', date: '2 days ago' },
  { name: 'Priya S.', rating: 5, product: 'Samsung Galaxy S26 Ultra', text: 'Fast delivery, genuine product verified. Will definitely buy again. The instalment plan made it so affordable.', date: '5 days ago' },
  { name: 'Suresh T.', rating: 5, product: 'AirPods Pro (2nd Gen)', text: 'Got it same day in Jaffna. Package was sealed, product is 100% original. Best price in the market.', date: '1 week ago' },
  { name: 'Kavitha M.', rating: 5, product: 'iPhone 16 Pro 256GB · XA', text: 'XA variant explained clearly by the team. Great value for money. Saved Rs. 30,000 compared to local!', date: '1 week ago' },
  { name: 'Rajan N.', rating: 5, product: 'Redmi A5', text: 'Budget phone with great specs. Lucky Mobile has the best range in Northern Sri Lanka. Very helpful staff.', date: '2 weeks ago' },
  { name: 'Tharshan A.', rating: 5, product: 'Samsung Galaxy A17', text: 'Instalment plan was easy to set up. Excellent service. Delivered right to my doorstep in Jaffna.', date: '2 weeks ago' },
]

export default function ReviewsSection() {
  return (
    <section className="bg-lm-bg py-20">
      <div className="max-w-content mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-[36px] tracking-[-1px] text-lm-ink">
            What our customers say
          </h2>
          <p className="font-body text-[15px] text-lm-muted mt-2">
            4.9 ★ from 2,400+ verified buyers in Jaffna and across Sri Lanka
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="bg-lm-surface rounded-[14px] p-5"
            >
              <div className="flex justify-between items-center mb-2">
                <div className="flex gap-0.5">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star key={j} size={12} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-lm-muted text-[11px]">{review.date}</span>
              </div>

              <p className="font-body font-semibold text-[14px] text-lm-ink mt-2">
                {review.name}
              </p>
              <p className="text-lm-muted text-[11px] font-medium mt-0.5">
                {review.product}
              </p>
              <p className="text-lm-muted text-[13px] leading-[1.65] mt-2">
                &ldquo;{review.text}&rdquo;
              </p>

              <span className="inline-block bg-lm-surface text-lm-muted text-[10px] font-bold rounded-full px-2 py-0.5 mt-3">
                ✓ Verified Purchase
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}