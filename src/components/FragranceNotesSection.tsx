import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { PRODUCTS, formatLkr, type PerfumeProduct } from '../data/products'

interface FragranceNotesSectionProps {
  onSelectProduct: (product: PerfumeProduct) => void
}

const FEATURED_IDS = ['rayhaan-lion', 'liquid-brun', 'asad-bourbon', 'hawas-ice']

export function FragranceNotesSection({ onSelectProduct }: FragranceNotesSectionProps) {
  const featuredList = PRODUCTS.filter((p) => FEATURED_IDS.includes(p.id))
  const [activeId, setActiveId] = useState(featuredList[0].id)
  const active = featuredList.find((p) => p.id === activeId) ?? featuredList[0]

  const rows = [
    { label: 'Top Notes', role: 'Opening Accord', value: active.notes.top },
    { label: 'Heart Notes', role: 'Signature Core', value: active.notes.heart },
    { label: 'Base Notes', role: 'Lasting Sillage', value: active.notes.base },
  ]

  return (
    <section id="feature" className="relative bg-[#060606] py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Header + Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/[0.08]">
          <div>
            <p className="font-sans text-[10px] tracking-[0.34em] text-[#c8a96e] uppercase">
              04 — Olfactory Architecture
            </p>
            <h2 className="mt-4 font-display text-[40px] sm:text-[56px] leading-[0.98] text-[#f2eee7]">
              Fragrance <span className="italic text-[#c8a96e]">Notes</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {featuredList.map((item) => {
              const selected = item.id === active.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`px-5 py-2.5 rounded-full font-sans text-[10px] tracking-[0.2em] uppercase transition-all cursor-pointer ${
                    selected
                      ? 'btn-gold-sm'
                      : 'border border-[#d4af37]/30 bg-[#0d0c0a] text-[#e8cf86] hover:border-[#e8cf86] hover:shadow-[0_0_16px_rgba(212,175,55,0.28)]'
                  }`}
                >
                  {item.name}
                </button>
              )
            })}
          </div>
        </div>

        {/* Clean Asymmetric 2-Column Plate & Spec Table */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left Studio Plate */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45 }}
                className="relative aspect-[3/4] w-full overflow-hidden bg-[#0c0c0e]"
              >
                {active.video ? (
                  <video
                    src={active.video}
                    poster={active.image}
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    preload="metadata"
                    aria-label={`${active.name} fragrance video`}
                    className="h-full w-full object-cover contrast-[1.06] saturate-[0.95]"
                  />
                ) : (
                  <img
                    src={active.image}
                    alt={active.name}
                    className="h-full w-full object-cover contrast-[1.06] saturate-[0.95]"
                  />
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060606]/75 to-transparent" />
                <div
                  className={`absolute left-6 right-6 flex items-baseline justify-between ${
                    active.video ? 'bottom-12' : 'bottom-5'
                  }`}
                >
                  <span className="font-sans text-[10px] tracking-[0.24em] text-[#ece8e1]/85 uppercase">
                    {active.brand}
                  </span>
                  <span className="font-sans text-[12px] text-[#c8a96e] tabular-nums">
                    {formatLkr(active.priceLkr)}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Specification Table */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <p className="font-sans text-[10px] tracking-[0.28em] text-[#9c968c] uppercase">
                  {active.brand} · {active.sizeMl}ML Eau de Parfum
                </p>
                <h3 className="mt-2 font-display text-[44px] sm:text-[56px] leading-none text-[#f2eee7]">
                  {active.name}
                </h3>
                <p className="mt-5 font-sans text-[14px] leading-[1.8] text-[#9c968c] max-w-xl">
                  {active.description}
                </p>

                <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  {rows.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-6 items-baseline"
                    >
                      <div className="sm:col-span-4">
                        <span className="block font-display text-[26px] leading-none text-[#ece8e1]">
                          {row.label}
                        </span>
                        <span className="mt-1 block font-sans text-[10px] tracking-[0.22em] text-[#c8a96e] uppercase">
                          {row.role}
                        </span>
                      </div>
                      <p className="sm:col-span-8 font-sans text-[13.5px] leading-[1.7] text-[#b4ada2]">
                        {row.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-9">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(active)}
                    className="btn-gold inline-flex items-center gap-3 px-8 py-4 font-sans text-[11px] font-medium tracking-[0.22em] uppercase cursor-pointer"
                  >
                    View Full Details
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
