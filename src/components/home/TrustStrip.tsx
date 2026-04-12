'use client'
import { motion } from 'framer-motion'
import { ShieldCheck, Zap, MessageCircle, RotateCcw } from 'lucide-react'
import { fadeInUp, staggerContainer } from '@/lib/animations'

const trustItems = [
  { icon: ShieldCheck, title: 'Genuine Products', sub: '100% authentic, certified' },
  { icon: Zap, title: 'Same-day Jaffna', sub: 'Order before 5PM' },
  { icon: MessageCircle, title: 'WhatsApp Support', sub: '0771943443 · 24/7' },
  { icon: RotateCcw, title: 'Easy Returns', sub: '7-day return policy' },
]

export default function TrustStrip() {
  return (
    <section className="bg-white border-y border-lm-border">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-2 lg:grid-cols-4"
      >
        {trustItems.map((item, i) => (
          <motion.div
            key={item.title}
            variants={fadeInUp}
            className={`py-8 px-6 flex flex-col items-center text-center ${
              i < trustItems.length - 1 ? 'lg:border-r border-lm-border' : ''
            }`}
          >
            <item.icon size={28} className="text-lm-muted mb-3" strokeWidth={1.5} />
            <h3 className="font-display font-semibold text-[15px] text-lm-ink mb-1">{item.title}</h3>
            <p className="font-body text-[12px] text-lm-muted">{item.sub}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
