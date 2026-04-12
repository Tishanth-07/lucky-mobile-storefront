'use client'
import { motion } from 'framer-motion'
import { MapPin, Phone } from 'lucide-react'
import { fadeInUp, staggerContainer } from '@/lib/animations'

const branches = [
  {
    name: 'Stanley Road Branch',
    address: 'No.05, Stanley Road, Jaffna',
    hours: 'Mon–Sat 8AM–8PM, Sun 9AM–5PM',
    phone: '0771943443',
    maps: 'https://maps.google.com/?q=Lucky+Mobile+Stanley+Road+Jaffna',
  },
  {
    name: 'Power House Road Branch',
    address: 'No.12, Power House Road, Jaffna',
    hours: 'Mon–Sat 8AM–8PM, Sun 9AM–5PM',
    phone: '0771943443',
    maps: 'https://maps.google.com/?q=Lucky+Mobile+Power+House+Road+Jaffna',
  },
]

export default function TrustSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-content mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-[36px] tracking-[-1px] text-lm-ink">
            Visit us in Jaffna
          </h2>
          <p className="font-body text-[15px] text-lm-muted mt-2">
            Two convenient branches — or shop online with island-wide delivery
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {branches.map(branch => (
            <motion.div
              key={branch.name}
              variants={fadeInUp}
              className="bg-lm-surface rounded-[20px] p-8 border border-lm-border"
            >
              <h3 className="font-display font-bold text-[18px] text-lm-ink mb-2">
                {branch.name}
              </h3>
              <p className="text-lm-muted text-[14px] mb-4">{branch.address}</p>
              <div className="text-[13px] text-lm-muted mb-4">
                <p>{branch.hours}</p>
              </div>

              <a
                href={branch.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-lm-muted font-semibold text-[13px] mb-2 hover:underline"
              >
                <MapPin size={14} />
                Get Directions
              </a>

              <a
                href={`https://wa.me/94${branch.phone.slice(1)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-lm-green font-semibold text-[13px] hover:underline"
              >
                <Phone size={14} />
                {branch.phone}
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}