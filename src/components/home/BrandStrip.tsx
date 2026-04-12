'use client'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '@/lib/animations'

const brands = [
  { name: 'Apple', color: '#1d1d1f', initial: '' },
  { name: 'Samsung', color: '#1428A0', initial: 'S' },
  { name: 'Xiaomi', color: '#FF6900', initial: 'X' },
  { name: 'OPPO', color: '#1D4E00', initial: 'O' },
  { name: 'Vivo', color: '#415FFF', initial: 'V' },
  { name: 'Infinix', color: '#E4002B', initial: 'I' },
  { name: 'Meizu', color: '#2B2B2B', initial: 'M' },
  { name: 'Honor', color: '#C8102E', initial: 'H' },
]

export default function BrandStrip() {
  return (
    <section className="bg-lm-surface py-20">
      <div className="max-w-content mx-auto px-6 text-center">
        <span className="text-lm-muted text-[11px] font-black uppercase tracking-[0.1em] block mb-2">
          Authorised stockist for
        </span>
        <h2 className="font-display font-bold text-[36px] tracking-[-1px] text-lm-ink">
          Every major brand. All genuine.
        </h2>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-[2px] mt-10"
        >
          {brands.map((brand, i) => (
            <motion.div
              key={brand.name}
              variants={fadeInUp}
              className={`bg-white p-8 flex flex-col items-center gap-2 cursor-pointer group transition-all duration-200 hover:text-white ${
                i === 0 ? 'rounded-tl-[16px]' : ''
              } ${i === 3 ? 'rounded-tr-[16px]' : ''} ${
                i === 4 ? 'rounded-bl-[16px]' : ''
              } ${i === 7 ? 'rounded-br-[16px]' : ''}`}
              whileHover={{
                backgroundColor: '#0E0E0E',
                y: -2,
              }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center font-display font-black text-[13px] transition-all duration-200 bg-lm-surface text-lm-ink group-hover:bg-white/12 group-hover:text-white"
              >
                {brand.name === 'Apple' ? (
                  <svg width="20" height="24" viewBox="0 0 384 512" fill="currentColor">
                    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
                  </svg>
                ) : (
                  brand.initial
                )}
              </div>
              <span className="font-display font-semibold text-[15px] text-lm-ink group-hover:text-white transition-colors duration-200">
                {brand.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}