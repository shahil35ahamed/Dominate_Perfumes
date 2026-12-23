import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  formatLkr,
  type FragranceCategory,
  type PerfumeProduct,
} from '../data/products'

interface CollectionSectionProps {
  onSelectProduct: (product: PerfumeProduct) => void
  onAddToCart: (product: PerfumeProduct, variant: '100ML') => void
}

export function CollectionSection({ onSelectProduct, onAddToCart }: CollectionSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | FragranceCategory>('All')

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS
    return PRODUCTS.filter(
      (p) => p.category === activeCategory || p.secondaryCategories.includes(activeCategory)
    )
  }, [activeCategory])

  return (
    <section id="collection" className="relative bg-[#060606] py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Asymmetric Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/[0.08]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-sans text-[10px] tracking-[0.34em] text-[#c8a96e] uppercase">
              01 — The Permanent Archive
            </p>
            <h2 className="mt-4 font-display text-[40px] sm:text-[56px] lg:text-[64px] leading-[0.98] text-[#f2eee7]">
              The Art of <span className="italic text-[#c8a96e]">Fragrance</span>
            </h2>
          </motion.div>

          <div className="flex flex-col lg:items-end gap-4">
            <p className="max-w-sm font-sans text-[13px] leading-[1.75] text-[#9c968c] lg:text-right">
              Eight curated 100ML icons sourced directly from the UAE. Confirm availability or
              order via WhatsApp concierge.
            </p>
            <span className="font-sans text-[10px] tracking-[0.26em] text-[#9c968c]/80 uppercase tabular-nums">
              Showing {String(filtered.length).padStart(2, '0')} / {String(PRODUCTS.length).padStart(2, '0')} editions
            </span>
          </div>
        </div>

        {/* Oval Glowing Gold Category Filter Pills */}
        <div className="flex items-center gap-3 overflow-x-auto py-7 border-b border-white/[0.06] no-scrollbar">
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-5 py-2.5 rounded-full font-sans text-[10px] tracking-[0.2em] uppercase transition-all cursor-pointer ${
                  active
                    ? 'btn-gold-sm'
                    : 'border border-[#d4af37]/30 bg-[#0d0c0a] text-[#e8cf86] hover:border-[#e8cf86] hover:shadow-[0_0_16px_rgba(212,175,55,0.28)]'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Museum-Plate 4-Column Product Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product, index) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.2) }}
                className="group flex flex-col"
              >
                {/* Borderless Expansive Image Plate */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0c0c0e]">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="block h-full w-full cursor-pointer"
                    aria-label={`View ${product.name}`}
                  >
                    <img
                      src={product.image}
                      alt={`${product.name} by ${product.brand}`}
                      loading="lazy"
                      className="editorial-photo h-full w-full object-cover object-center"
                    />
                  </button>

                  {/* Oval Glowing Gold Quick-Add Pill Sliding Up on Hover */}
                  <button
                    type="button"
                    onClick={() => onAddToCart(product, '100ML')}
                    className="btn-gold-sm absolute left-4 right-4 bottom-4 flex items-center justify-center gap-2 px-5 py-3 font-sans text-[10px] tracking-[0.2em] uppercase translate-y-16 opacity-0 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 cursor-pointer"
                  >
                    <span>Quick Add · {product.sizeMl}ML</span>
                    <Plus className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </button>
                </div>

                {/* Left-Aligned Editorial Metadata */}
                <div className="mt-5 flex flex-col">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-sans text-[10px] tracking-[0.22em] text-[#9c968c] uppercase">
                      {product.brand}
                    </span>
                    <span className="font-sans text-[10px] tracking-[0.18em] text-[#8c867c] tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="mt-2 flex items-baseline justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left font-display text-[25px] leading-tight text-[#f2eee7] transition-colors group-hover:text-[#c8a96e] cursor-pointer"
                    >
                      {product.name}
                    </button>
                    <span className="shrink-0 font-sans text-[13px] font-normal tracking-[0.04em] text-[#ece8e1] tabular-nums">
                      {formatLkr(product.priceLkr)}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between pt-3 border-t border-white/[0.07]">
                    <span className="font-sans text-[11px] text-[#8c867c]">
                      {product.sizeMl}ML · Eau de Parfum
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="btn-gold-sm px-4 py-1.5 font-sans text-[10px] tracking-[0.18em] uppercase cursor-pointer"
                    >
                      Inspect
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-16 border-t border-white/[0.06] pt-6 font-sans text-[11px] tracking-[0.12em] text-[#7c766d]">
          Prices listed in LKR match @dominate_perfumes curated releases. Final availability is
          confirmed via WhatsApp before courier dispatch.
        </p>
      </div>
    </section>
  )
}
