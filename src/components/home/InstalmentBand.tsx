'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { fadeInUp } from '@/lib/animations'

const banks = ['Sampath', 'BOC', 'HNB', 'Commercial', "People's", 'Seylan']
const months = [3, 6, 12, 24]

export default function InstalmentBand() {
  const [selectedMonth, setSelectedMonth] = useState(12)
  const samplePrice = 428000
  const monthly = Math.round(samplePrice / selectedMonth)

  return (
    <section className="bg-lm-navy py-20">
      <div className="max-w-content mx-auto px-6 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <span className="text-lm-muted text-[11px] font-black uppercase tracking-[0.1em] block mb-3">
            0% Interest Available
          </span>

          <h2 className="font-display font-bold text-[clamp(28px,4vw,52px)] text-white tracking-[-1.5px] mb-4">
            Get your phone today.
            <br />
            <span className="text-lm-muted">Pay over 12 months.</span>
          </h2>

          <p className="font-body text-[15px] text-white/60 mb-10 max-w-[520px] mx-auto">
            0% instalment plans available through all major Sri Lankan banks
          </p>

          {/* Bank chips */}
          <div className="flex justify-center gap-3 flex-wrap mb-10">
            {banks.map(bank => (
              <span
                key={bank}
                className="bg-white/[.08] border border-white/[.12] rounded-[8px] px-5 py-2 font-body text-[13px] font-semibold text-white/80"
              >
                {bank}
              </span>
            ))}
          </div>

          {/* EMI Calculator */}
          <div className="bg-white/[.06] border border-white/[.1] rounded-[16px] p-6 max-w-[500px] mx-auto">
            <p className="text-white/50 text-[12px] font-medium mb-3">Calculate your instalment</p>
            <p className="text-white text-[15px] font-body mb-4">
              iPhone 17 Pro Max · <span className="font-mono font-bold">Rs. {samplePrice.toLocaleString()}</span>
            </p>

            {/* Month selector */}
            <div className="flex justify-center gap-2 mb-4">
              {months.map(m => (
                <button
                  key={m}
                  onClick={() => setSelectedMonth(m)}
                  className={`px-4 py-2 rounded-[8px] text-[13px] font-bold transition-all duration-200 ${
                    m === selectedMonth
                      ? 'bg-lm-accent text-white'
                      : 'bg-white/[.08] text-white/60 hover:bg-white/[.15]'
                  }`}
                >
                  {m}mo
                </button>
              ))}
            </div>

            <div className="bg-white/[.08] rounded-[10px] px-4 py-3">
              <p className="text-white/50 text-[11px] mb-1">Monthly payment</p>
              <p className="font-mono font-bold text-[28px] text-white">
                Rs. {monthly.toLocaleString()}
                <span className="text-white/40 text-[14px] font-normal">/month</span>
              </p>
              <p className="text-white/40 text-[11px] mt-1">× {selectedMonth} months · 0% interest</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
