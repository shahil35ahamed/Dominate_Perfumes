import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ShoppingBag, MessageCircle, ShieldCheck, Truck } from 'lucide-react'
import { formatLkr, buildWhatsAppLink, type PerfumeProduct } from '../data/products'

interface ProductModalProps {
  product: PerfumeProduct | null
  onClose: () => void
  onAddToCart: (product: PerfumeProduct, variant: '100ML') => void
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [size, setSize] = useState<'100ML' | '10ML'>('100ML')

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#040405]/88 backdrop-blur-xl p-4 sm:p-6"
        >
          <motion.div
            key="modal-card"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-4xl max-h-[90vh] overflow-y-auto grid-cols-1 md:grid-cols-2 border border-white/[0.12] bg-[#0a0a0b] shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center border border-white/15 bg-[#070708]/75 text-[#f4f1ea]/80 transition-colors hover:border-[#d4af37] hover:text-[#e8cf86] cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>

            {/* Left Bottle Photography */}
            <div className="relative bg-[#070708] flex items-center justify-center min-h-[300px] md:min-h-[480px] overflow-hidden">
              {product.video ? (
                <video
                  src={product.video}
                  poster={product.image}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  preload="metadata"
                  aria-label={`${product.name} product video`}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover object-center"
                />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0e]/70 via-transparent to-transparent" />
            </div>

            {/* Right Product Specifications */}
            <div className="flex flex-col justify-between p-7 sm:p-9">
              <div>
                <p className="font-sans text-[10px] tracking-[0.3em] text-[#c8a96e] uppercase">
                  {product.brand} · {product.category}
                </p>
                <h3 className="mt-2 font-display text-4xl leading-none text-[#f2eee7]">
                  {product.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-sans text-lg font-normal tracking-[0.04em] text-[#ece8e1] tabular-nums">
                    {size === '100ML'
                      ? formatLkr(product.priceLkr)
                      : product.decantPriceLkr
                        ? formatLkr(product.decantPriceLkr)
                        : 'Price on WhatsApp'}
                  </span>
                  <span className="font-sans text-[10px] tracking-[0.2em] text-[#b8b1a3]/70 uppercase">
                    {product.availabilityNote}
                  </span>
                </div>

                <p className="mt-5 font-sans text-[13px] leading-[1.8] text-[#b8b1a3]">
                  {product.description}
                </p>

                {/* Size Toggle */}
                <div className="mt-6">
                  <p className="font-sans text-[10px] tracking-[0.24em] text-[#e8cf86]/80 uppercase mb-2.5">
                    Select Format
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(['100ML', '10ML'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSize(opt)}
                        className={`py-2.5 px-4 rounded-full font-sans text-[10px] tracking-[0.18em] uppercase transition-all cursor-pointer ${
                          size === opt
                            ? 'btn-gold-sm'
                            : 'border border-[#d4af37]/30 bg-[#0d0c0a] text-[#e8cf86] hover:border-[#e8cf86]'
                        }`}
                      >
                        {opt === '100ML' ? '100ML Full Bottle' : '10ML Decant'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fragrance Notes */}
                <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-[12px]">
                  <div className="flex justify-between gap-4">
                    <span className="font-sans tracking-[0.18em] text-[#d4af37] uppercase text-[10px] shrink-0">
                      Top
                    </span>
                    <span className="text-right text-[#c7c0b3]">{product.notes.top}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="font-sans tracking-[0.18em] text-[#d4af37] uppercase text-[10px] shrink-0">
                      Heart
                    </span>
                    <span className="text-right text-[#c7c0b3]">{product.notes.heart}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="font-sans tracking-[0.18em] text-[#d4af37] uppercase text-[10px] shrink-0">
                      Base
                    </span>
                    <span className="text-right text-[#c7c0b3]">{product.notes.base}</span>
                  </div>
                </div>
              </div>

              <div className="mt-7 space-y-3">
                {size === '100ML' ? (
                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(product, '100ML')
                      onClose()
                    }}
                    className="btn-gold w-full flex items-center justify-center gap-2 py-3.5 font-sans text-[11px] font-semibold tracking-[0.22em] uppercase cursor-pointer"
                  >
                    <ShoppingBag className="h-4 w-4" strokeWidth={1.8} />
                    Add 100ML to Bag · {formatLkr(product.priceLkr)}
                  </button>
                ) : null}

                <a
                  href={buildWhatsAppLink(
                    size === '100ML'
                      ? `Hello DOMINATE PERFUMES! I'd like to order ${product.name} (${product.brand}) - 100ML (${formatLkr(product.priceLkr)}). Please confirm availability.`
                      : `Hello DOMINATE PERFUMES! I'd like to inquire about the 10ML decant for ${product.name} (${product.brand}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${size === '10ML' ? 'btn-gold' : 'btn-gold-outline'} w-full flex items-center justify-center gap-2 py-3.5 font-sans text-[11px] font-medium tracking-[0.22em] uppercase`}
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
                  {size === '100ML' ? 'Order Directly on WhatsApp' : 'Inquire 10ML Decant on WhatsApp'}
                </a>

                <div className="flex items-center justify-between pt-2 text-[10px] tracking-[0.14em] text-[#b8b1a3]/75 uppercase">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#d4af37]" strokeWidth={1.4} />
                    100% Authentic UAE
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Truck className="h-3.5 w-3.5 text-[#d4af37]" strokeWidth={1.4} />
                    Islandwide Delivery
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
