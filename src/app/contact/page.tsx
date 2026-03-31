import { MapPin, Phone, Clock, Mail, MessageCircle } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Contact Us - LuckyMobile.lk',
  description: 'Get in touch with LuckyMobile.lk for inquiries, support, and showroom details.',
}

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header Banner */}
      <div className="relative bg-midnight text-white py-24 mb-16 overflow-hidden">
        {/* Background Accent */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-[50%] -right-[10%] w-[80%] h-[200%] bg-gradient-to-l from-saffron to-transparent rotate-12 blur-3xl transform"></div>
        </div>
        
        <div className="lm-container relative z-10 text-center max-w-2xl mx-auto">
          <span className="inline-block font-poppins text-[11px] font-bold tracking-[3px] uppercase text-saffron mb-4">
            We're Here to Help
          </span>
          <h1 className="font-poppins text-[40px] md:text-[56px] font-bold mb-6 leading-tight tracking-tight">
            Contact Us
          </h1>
          <p className="font-poppins text-[16px] text-white/70 leading-relaxed font-light">
            Have a question about a product, your order, or our warranties? 
            Reach out to our team via WhatsApp, Email, or visit our showroom.
          </p>
        </div>
      </div>

      <div className="lm-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start max-w-5xl mx-auto">
          
          {/* Contact Details */}
          <div className="flex flex-col gap-8">
            <h2 className="font-poppins text-[28px] font-bold text-text mb-2">Get In Touch</h2>
            <p className="font-poppins text-[15px] text-text-2 mb-6">
              Our customer service team is available every day to assist you with your premium tech needs.
            </p>

            {/* Visit Us */}
            <div className="flex gap-5 items-start">
              <div className="w-12 h-12 rounded-full bg-saffron/10 flex items-center justify-center shrink-0">
                <MapPin className="text-saffron" size={24} />
              </div>
              <div>
                <h3 className="font-poppins text-[18px] font-bold text-text mb-1">Our Showroom</h3>
                <p className="font-poppins text-[15px] text-text-2 leading-relaxed">
                  145A Hospital Road<br />
                  Jaffna, 40000<br />
                  Sri Lanka
                </p>
              </div>
            </div>

            <hr className="border-border" />

            {/* Call Us */}
            <div className="flex gap-5 items-start">
              <div className="w-12 h-12 rounded-full bg-saffron/10 flex items-center justify-center shrink-0">
                <Phone className="text-saffron" size={24} />
              </div>
              <div>
                <h3 className="font-poppins text-[18px] font-bold text-text mb-1">Phone & WhatsApp</h3>
                <p className="font-poppins text-[15px] text-text-2 mb-3">
                  +94 77 194 3443
                </p>
                <Link 
                  href="https://wa.me/94771943443" 
                  target="_blank"
                  className="inline-flex items-center gap-2 font-poppins text-[14px] font-bold text-white bg-[#25D366] hover:bg-[#20BE5A] transition-colors py-2 px-6 rounded-full"
                >
                  <MessageCircle size={18} /> Chat on WhatsApp
                </Link>
              </div>
            </div>

            <hr className="border-border" />

            {/* Email Us */}
            <div className="flex gap-5 items-start">
              <div className="w-12 h-12 rounded-full bg-saffron/10 flex items-center justify-center shrink-0">
                <Mail className="text-saffron" size={24} />
              </div>
              <div>
                <h3 className="font-poppins text-[18px] font-bold text-text mb-1">Email Support</h3>
                <p className="font-poppins text-[15px] text-text-2">
                  <a href="mailto:support@luckymobile.lk" className="text-midnight hover:text-saffron transition-colors font-medium">
                    support@luckymobile.lk
                  </a>
                </p>
              </div>
            </div>

            <hr className="border-border" />

            {/* Working Hours */}
            <div className="flex gap-5 items-start">
              <div className="w-12 h-12 rounded-full bg-saffron/10 flex items-center justify-center shrink-0">
                <Clock className="text-saffron" size={24} />
              </div>
              <div>
                <h3 className="font-poppins text-[18px] font-bold text-text mb-1">Working Hours</h3>
                <p className="font-poppins text-[15px] text-text-2 leading-relaxed">
                  Monday – Sunday<br />
                  9:00 AM – 8:00 PM
                </p>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="bg-bg border border-border rounded-xl p-8 lg:p-10">
            <h2 className="font-poppins text-[24px] font-bold text-text mb-2">Send us a Message</h2>
            <p className="font-poppins text-[14px] text-text-2 mb-8">
              Fill out the form below and we'll get back to you as soon as possible.
            </p>

            <form className="flex flex-col gap-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="font-poppins text-[12px] font-bold uppercase tracking-wider text-text-3">Your Name</label>
                  <input type="text" className="h-12 border border-border bg-white rounded-md px-4 font-poppins text-[14px] outline-none focus:border-midnight transition-colors" placeholder="John Doe" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-poppins text-[12px] font-bold uppercase tracking-wider text-text-3">Email Address</label>
                  <input type="email" className="h-12 border border-border bg-white rounded-md px-4 font-poppins text-[14px] outline-none focus:border-midnight transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="font-poppins text-[12px] font-bold uppercase tracking-wider text-text-3">Subject</label>
                <input type="text" className="h-12 border border-border bg-white rounded-md px-4 font-poppins text-[14px] outline-none focus:border-midnight transition-colors" placeholder="Order Inquiry" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-poppins text-[12px] font-bold uppercase tracking-wider text-text-3">Message</label>
                <textarea rows={5} className="resize-none border border-border bg-white rounded-md p-4 font-poppins text-[14px] outline-none focus:border-midnight transition-colors py-3" placeholder="How can we help you?"></textarea>
              </div>

              <button type="button" className="h-12 mt-2 bg-midnight hover:bg-[#1E1E38] transition-colors text-white font-poppins text-[15px] font-bold rounded-md">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  )
}
