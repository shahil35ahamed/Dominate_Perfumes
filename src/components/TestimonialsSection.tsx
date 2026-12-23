import { motion } from 'framer-motion'
import { ArrowUpRight, Instagram } from 'lucide-react'
import { BRAND_CONFIG, PRODUCTS, buildWhatsAppLink } from '../data/products'

export function TestimonialsSection() {
  const shareUrl = buildWhatsAppLink(
    `Hello ${BRAND_CONFIG.name}! I'd like to share a review of my recent order.`
  )

  return (
    <section className="relative bg-[#09090a] py-24 sm:py-28 border-t border-white/[0.08]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Top Row: Editorial Heading & Instagram Follow */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/[0.08]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-sans text-[10px] tracking-[0.34em] text-[#c8a96e] uppercase">
              05 — Client Journal &amp; Community
            </p>
            <h2 className="mt-4 font-display text-[38px] sm:text-[52px] leading-[1.0] text-[#f2eee7]">
              Follow <span className="italic text-[#c8a96e]">{BRAND_CONFIG.instagramHandle}</span>
            </h2>
          </motion.div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex items-center gap-2 px-6 py-3 font-sans text-[10px] tracking-[0.2em] uppercase"
            >
              <Instagram className="h-3.5 w-3.5" strokeWidth={1.8} />
              View Instagram
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </a>
            <a
              href={shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-outline px-6 py-3 font-sans text-[10px] tracking-[0.22em] uppercase"
            >
              Share a Review
            </a>
          </div>
        </div>

        {/* Clean 4-Frame Visual Archive Strip (replaces ugly dashed placeholder boxes!) */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {PRODUCTS.slice(0, 4).map((item, idx) => (
            <motion.a
              key={item.id}
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group relative aspect-square overflow-hidden bg-[#0c0c0e]"
            >
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="editorial-photo h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-[#060606]/0 transition-colors duration-400 group-hover:bg-[#060606]/45 flex items-end p-5">
                <div className="opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <p className="font-sans text-[9px] tracking-[0.24em] text-[#c8a96e] uppercase">
                    {BRAND_CONFIG.instagramHandle}
                  </p>
                  <p className="font-display text-xl text-[#f2eee7] mt-0.5">{item.name}</p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Honest Client Impressions Strip (zero fake quotes!) */}
        <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/[0.06] pt-7">
          <p className="font-serif-editorial italic text-[20px] text-[#aba499]">
            Verified client testimonials can be added anytime inside{' '}
            <code className="not-italic font-sans text-[12px] text-[#c8a96e]">
              src/data/products.ts
            </code>
            .
          </p>
          <span className="font-sans text-[10px] tracking-[0.24em] text-[#7c766d] uppercase shrink-0">
            No fabricated reviews
          </span>
        </div>
      </div>
    </section>
  )
}
