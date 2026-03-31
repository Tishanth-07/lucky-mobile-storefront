// FILE: app/about/page.tsx
import Image from 'next/image'
import Link from 'next/link'
import { ShieldCheck, Tags, HeartHandshake, CheckCircle, MapPin, Phone, Mail, Clock } from 'lucide-react'

export const metadata = {
  title: 'About Us | LuckyMobile.lk',
  description: 'Jaffna\'s most trusted premium mobile store since 2010. Offering 100% genuine Apple and Android devices.',
}

export default function AboutPage() {
  return (
    <div className="bg-white">
      <main className="min-h-screen bg-white pt-8 pb-20">
        
        {/* Page Hero */}
        <section className="lm-container mb-24">
          <div className="bg-midnight rounded-xl p-12 md:p-24 text-center relative overflow-hidden">
            <span className="bg-white/10 text-saffron font-poppins text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-sm mb-6 inline-block">
              Our Story
            </span>
            <h1 className="font-poppins text-[40px] md:text-[64px] font-bold text-white mb-6 leading-tight tracking-tight relative z-10">
              The Premium Standard
            </h1>
            <p className="font-poppins text-[16px] md:text-[18px] text-white/50 max-w-2xl mx-auto leading-relaxed relative z-10">
              Redefining Mobile Retail in Jaffna since 2010. We bring the world's best technology closer to you, with uncompromising quality, honest pricing, and exceptional service.
            </p>
          </div>
        </section>

        {/* 2-col Brand Intro */}
        <section className="lm-container mb-24">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 w-full bg-bg rounded-lg p-10 h-[500px] relative border border-border">
              <Image
                src="https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&q=90"
                alt="Our Store"
                fill
                className="object-cover rounded-lg p-4"
                unoptimized
              />
            </div>
            <div className="flex-1">
              <h2 className="font-poppins text-[32px] md:text-[40px] font-bold text-text mb-8 leading-tight">
                Not just another mobile shop. A tech destination.
              </h2>
              <div className="space-y-6 font-poppins text-[16px] text-text-2 leading-relaxed">
                <p>
                  At LuckyMobile.lk, we recognized a gap in the Jaffna market for a professional, reliable, and premium retail experience. For over a decade, we've focused entirely on customer satisfaction over quick sales.
                </p>
                <p>
                  Whether you are upgrading to the latest iPhone ecosystem, seeking the productivity power of a Samsung Galaxy Ultra, or needing expert advice on accessories, our team is trained to deliver insights, not just products.
                </p>
                <p className="font-bold text-text">
                  Every device we sell is TRCSL approved, fully duty-paid, and backed by comprehensive warranties. That's the LuckyMobile Promise.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="bg-bg py-24 mb-24">
          <div className="lm-container">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="font-poppins text-[32px] font-bold text-text mb-4">The Pillars of Our Success</h2>
              <p className="font-poppins text-[16px] text-text-2">We built our reputation by sticking to four simple, non-negotiable principles.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: ShieldCheck, title: 'Uncompromising Quality', desc: 'We never deal in refurbished, gray market, or counterfeit products. 100% sealed authenticity.' },
                { icon: Tags, title: 'Transparent Pricing', desc: 'The price you see is the price you pay. No hidden card fees or surprise charges at checkout.' },
                { icon: HeartHandshake, title: 'Lifetime Support', desc: 'Our relationship doesn\'t end at the sale. We offer free data transfers, basic setup, and software support.' },
                { icon: CheckCircle, title: 'TRCSL Compliance', desc: 'Sleep easy knowing your device is fully registered and whitelisted on all Sri Lankan networks.' },
              ].map(f => {
                const Icon = f.icon
                return (
                  <div key={f.title} className="bg-white p-10 rounded-md border border-border flex flex-col hover:border-border-2 transition-colors">
                    <div className="w-14 h-14 bg-bg rounded-sm flex items-center justify-center mb-8 text-text">
                      <Icon size={24} />
                    </div>
                    <h3 className="font-poppins text-[18px] font-bold text-text mb-4">{f.title}</h3>
                    <p className="font-poppins text-[14px] text-text-2 leading-relaxed flex-1">{f.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Store Info & Map */}
        <section className="lm-container">
          <div className="bg-white border border-border rounded-xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              
              <div>
                <h2 className="font-poppins text-[32px] font-bold text-text mb-8">Visit Our Showroom</h2>
                <div className="space-y-8">
                  {[
                    { icon: MapPin, title: 'Location', text: '145A Hospital Road\nJaffna, Sri Lanka 40000' },
                    { icon: Clock, title: 'Opening Hours', text: 'Monday - Sunday\n9:00 AM - 8:00 PM' },
                    { icon: Phone, title: 'Contact Support', text: '+94 77 194 3443\n+94 21 222 3443' },
                    { icon: Mail, title: 'Email Address', text: 'support@luckymobile.lk' },
                  ].map(info => {
                    const Icon = info.icon
                    return (
                      <div key={info.title} className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-saffron-bg text-saffron flex items-center justify-center shrink-0 mt-1">
                          <Icon size={18} />
                        </div>
                        <div>
                          <p className="font-poppins text-[11px] font-bold uppercase tracking-widest text-text-3 mb-1">{info.title}</p>
                          <p className="font-poppins text-[15px] text-text font-medium whitespace-pre-line leading-relaxed">{info.text}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
                <div className="mt-10">
                  <a href="https://wa.me/94771943443" target="_blank" rel="noopener noreferrer" className="btn-primary px-8 h-[52px] inline-flex items-center justify-center text-[15px]">
                    Get Directions
                  </a>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="w-full h-[400px] lg:h-auto min-h-[400px] bg-bg rounded-lg border border-border relative overflow-hidden flex flex-col items-center justify-center text-text-3">
                <MapPin size={48} className="mb-4 opacity-50" />
                <p className="font-poppins text-[16px] font-bold">Interactive Map Component</p>
                <p className="font-poppins text-[13px] mt-2 text-center max-w-xs">Integrate Google Maps iframe here facing Hospital Road, Jaffna.</p>
              </div>

            </div>
          </div>
        </section>

      </main>
    </div>
  )
}