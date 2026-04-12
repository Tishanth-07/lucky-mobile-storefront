'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '@/lib/animations'

export default function PromoBanner() {
  return (
    <section className="bg-lm-bg py-20">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-content mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-5"
      >
        {/* Card 1 — Trade-In */}
        <motion.div
          variants={fadeInUp}
          className="bg-lm-navy text-white rounded-[20px] p-10 relative overflow-hidden"
        >
          {/* Decorative circles */}
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/[.04]" />
          <div className="absolute -bottom-20 -right-20 w-60 h-60 rounded-full bg-white/[.03]" />

          <span className="text-lm-muted text-[11px] font-black uppercase tracking-[0.1em] block mb-3 relative z-10">
            Trade-In Offer
          </span>
          <h3 className="font-display font-bold text-[24px] tracking-[-0.5px] leading-[1.15] mb-3 relative z-10">
            Your old phone is worth more than you think
          </h3>
          <p className="text-white/60 text-[14px] leading-[1.6] mb-5 relative z-10">
            Get an instant quote and apply it toward your new purchase
          </p>
          <Link
            href="/contact"
            className="text-white font-bold text-[13px] border-b border-white/40 pb-0.5 inline-block hover:border-white transition-colors relative z-10"
          >
            Get Trade-In Quote →
          </Link>
        </motion.div>

        {/* Card 2 — Same-Day Delivery */}
        <motion.div
          variants={fadeInUp}
          className="bg-[#1B5E20] text-white rounded-[20px] p-10 relative overflow-hidden"
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/[.08]" />

          <span className="text-white/60 text-[11px] font-black uppercase tracking-[0.1em] block mb-3 relative z-10">
            Same-Day Delivery
          </span>
          <h3 className="font-display font-bold text-[24px] tracking-[-0.5px] leading-[1.15] mb-3 relative z-10">
            In Jaffna? Get it today.
          </h3>
          <p className="text-white/70 text-[14px] leading-[1.6] mb-5 relative z-10">
            Order before 5PM — your phone arrives same day. Free for orders above Rs. 30,000.
          </p>
          <Link
            href="/about"
            className="text-white font-bold text-[13px] border-b border-white/40 pb-0.5 inline-block hover:border-white transition-colors relative z-10"
          >
            See delivery zones →
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}