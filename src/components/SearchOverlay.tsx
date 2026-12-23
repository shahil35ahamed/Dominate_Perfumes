import { useState, useMemo, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { PRODUCTS, formatLkr, type PerfumeProduct } from '../data/products'

interface SearchOverlayProps {
  open: boolean
  onClose: () => void
  onSelectProduct: (product: PerfumeProduct) => void
}

export function SearchOverlay({ open, onClose, onSelectProduct }: SearchOverlayProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100)
    } else {
      setQuery('')
    }
  }, [open])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return PRODUCTS
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="search-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex flex-col bg-[#050505]/97 backdrop-blur-xl"
        >
          <div className="mx-auto w-full max-w-4xl px-6 pt-12 pb-8 flex-1 overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/[0.15] pb-5">
              <div className="flex flex-1 items-center gap-4">
                <Search className="h-5 w-5 text-[#c8a96e]" strokeWidth={1.4} />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search fragrances, brands, or categories..."
                  className="w-full bg-transparent font-serif-editorial text-2xl sm:text-3xl text-[#f4f1ea] placeholder:text-[#b8b1a3]/45 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="ml-4 flex h-10 w-10 items-center justify-center border border-white/15 text-[#f4f1ea]/80 hover:border-[#d4af37] hover:text-[#e8cf86] cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <p className="mt-6 font-sans text-[10px] tracking-[0.3em] text-[#b8b1a3]/65 uppercase">
              {results.length} {results.length === 1 ? 'Fragrance' : 'Fragrances'}
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {results.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    onSelectProduct(product)
                    onClose()
                  }}
                  className="flex items-center gap-4 border border-white/10 bg-[#0d0d10]/80 p-3 text-left transition-all hover:border-[#d4af37]/50 cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-20 w-16 object-cover bg-[#070708] shrink-0"
                  />
                  <div>
                    <p className="font-sans text-[9px] tracking-[0.24em] text-[#d4af37] uppercase">
                      {product.brand}
                    </p>
                    <p className="font-display text-sm tracking-[0.12em] text-[#f4f1ea] mt-0.5">
                      {product.name}
                    </p>
                    <p className="font-sans text-xs text-[#e8cf86] mt-1">
                      {formatLkr(product.priceLkr)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
