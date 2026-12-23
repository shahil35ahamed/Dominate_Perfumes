import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PRODUCTS, buildWhatsAppLink } from '../data/products'

export function DecantSection() {
  const [selectedName, setSelectedName] = useState(PRODUCTS[0].name)

  const waUrl = buildWhatsAppLink(
    `Hello DOMINATE PERFUMES! I'd like to inquire about the 10ML decant price and availability for ${selectedName}.`
  )

  return (
    <section
      id="decants"
      className="relative bg-[#0b0b0c] py-24 sm:py-32 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial 10ML Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative overflow-hidden bg-[#060606]"
          >
            <img
              src="/images/decant-collection.jpg"
              alt="10ML glass travel perfume decants on dark marble"
              className="aspect-[16/10] w-full object-cover contrast-[1.05] saturate-[0.94]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060606]/70 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between font-sans text-[10px] tracking-[0.26em] text-[#ece8e1]/85 uppercase">
              <span>10ML Glass Atomizer</span>
              <span className="text-[#c8a96e]">~150 Sprays</span>
            </div>
          </motion.div>

          {/* Editorial Copy & Minimal Inquiry Selector */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-sans text-[10px] tracking-[0.34em] text-[#c8a96e] uppercase">
              02 — The Decant Program
            </p>

            <h2 className="mt-4 font-display text-[38px] sm:text-[48px] leading-[1.02] text-[#f2eee7]">
              Your Favourite Scent.
              <span className="block italic text-[#c8a96e] mt-1">Your Perfect Size.</span>
            </h2>

            <p className="mt-6 font-sans text-[13.5px] leading-[1.85] text-[#aba499]">
              Drawn cleanly from authentic full bottles into weighted 10ML glass atomizers. Live
              with a fragrance across warm days and late nights before committing to 100ML.
            </p>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <p className="font-sans text-[10px] tracking-[0.24em] text-[#9c968c] uppercase mb-3.5">
                Choose scent to request price
              </p>
              <div className="flex flex-wrap gap-2">
                {PRODUCTS.slice(0, 6).map((p) => {
                  const active = selectedName === p.name
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedName(p.name)}
                      className={`px-4 py-2 rounded-full font-sans text-[10px] tracking-[0.16em] uppercase transition-all cursor-pointer ${
                        active
                          ? 'btn-gold-sm'
                          : 'border border-[#d4af37]/30 bg-[#0d0c0a] text-[#e8cf86] hover:border-[#e8cf86] hover:shadow-[0_0_14px_rgba(212,175,55,0.28)]'
                      }`}
                    >
                      {p.name}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold inline-flex items-center gap-2.5 px-7 py-4 font-sans text-[11px] font-medium tracking-[0.22em] uppercase"
              >
                Inquire 10ML · {selectedName}
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
              </a>
            </div>
            <p className="mt-4 font-sans text-[11px] text-[#7c766d]">
              10ML pricing and availability are confirmed directly via WhatsApp.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
