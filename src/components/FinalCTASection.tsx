import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { BRAND_CONFIG, buildWhatsAppLink } from '../data/products'

export function FinalCTASection() {
  const waChatUrl = buildWhatsAppLink(
    `Hello ${BRAND_CONFIG.name}! I'd like help choosing my signature fragrance.`
  )

  return (
    <section className="relative overflow-hidden bg-[#040404] py-28 sm:py-36 border-t border-white/[0.08]">
      {/* Subtle quiet smoke atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-35"
        style={{ backgroundImage: "url('/images/hero-smoke-bg.jpg')" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060606] via-[#040404]/55 to-[#060606]" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-sans text-[10px] tracking-[0.38em] text-[#c8a96e] uppercase">
            Private Fragrance Concierge
          </p>

          <h2 className="mt-6 font-display text-[48px] sm:text-[68px] lg:text-[80px] leading-[0.96] text-[#f2eee7]">
            Your Signature Scent
            <span className="block italic text-[#c8a96e] mt-1">Is Waiting.</span>
          </h2>

          <p className="mt-6 mx-auto max-w-md font-sans text-[13.5px] leading-[1.85] text-[#aba499]">
            Speak directly with our Sri Lanka concierge on WhatsApp for recommendations, 10ML
            decants, and islandwide delivery.
          </p>

          <div className="mt-11 flex flex-wrap items-center justify-center gap-7">
            <a
              href="#collection"
              className="btn-gold inline-flex items-center gap-3 px-9 py-4 font-sans text-[11px] font-medium tracking-[0.22em] uppercase"
            >
              Explore Fragrances
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>
            <a
              href={waChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-outline inline-flex items-center justify-center px-9 py-4 font-sans text-[11px] tracking-[0.22em] uppercase"
            >
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
