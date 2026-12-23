import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, Trash2, MessageCircle, ShoppingBag } from 'lucide-react'
import { formatLkr, buildWhatsAppLink, type PerfumeProduct } from '../data/products'

export interface CartItem {
  product: PerfumeProduct
  variant: '100ML'
  quantity: number
}

interface CartDrawerProps {
  open: boolean
  items: CartItem[]
  onClose: () => void
  onUpdateQty: (id: string, delta: number) => void
  onRemove: (id: string) => void
  onClear: () => void
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const subtotal = items.reduce((sum, item) => sum + item.product.priceLkr * item.quantity, 0)

  const orderSummaryMessage = () => {
    const lines = items.map(
      (i) =>
        `• ${i.product.name} (${i.product.brand}, ${i.variant}) × ${i.quantity} = ${formatLkr(
          i.product.priceLkr * i.quantity
        )}`
    )
    return `Hello DOMINATE PERFUMES! I would like to place an order:\n\n${lines.join(
      '\n'
    )}\n\nEstimated Subtotal: ${formatLkr(subtotal)}\nPlease confirm availability and islandwide delivery fee.`
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[75] bg-black/70 backdrop-blur-sm"
          />
          <motion.aside
            key="cart-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-[85] flex w-full max-w-md flex-col border-l border-white/[0.1] bg-[#080809] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-4 w-4 text-[#c8a96e]" strokeWidth={1.4} />
                <h3 className="font-display text-2xl text-[#f2eee7]">
                  Your Bag
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping bag"
                className="flex h-8 w-8 items-center justify-center text-[#b8b1a3] hover:text-[#e8cf86] cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-10 w-10 text-[#d4af37]/30 mb-4" strokeWidth={1.2} />
                  <p className="font-display text-sm tracking-[0.2em] text-[#f4f1ea]/80">
                    Your Bag Is Empty
                  </p>
                  <p className="mt-2 font-sans text-[12px] text-[#b8b1a3]">
                    Explore our curated collection of authentic UAE fragrances.
                  </p>
                  <a
                    href="#collection"
                    onClick={onClose}
                    className="btn-gold-outline mt-6 px-6 py-2.5 font-sans text-[10px] tracking-[0.22em] uppercase"
                  >
                    Browse Collection
                  </a>
                </div>
              ) : (
                <div className="space-y-5">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex gap-4 border-b border-white/8 pb-5"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-24 w-[72px] shrink-0 object-cover border border-[#d4af37]/15 bg-[#070708]"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-sans text-[9px] tracking-[0.22em] text-[#d4af37] uppercase">
                              {item.product.brand} · {item.variant}
                            </p>
                            <h4 className="font-display text-sm tracking-[0.1em] text-[#f4f1ea] mt-0.5">
                              {item.product.name}
                            </h4>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(item.product.id)}
                            aria-label={`Remove ${item.product.name}`}
                            className="text-[#b8b1a3]/60 hover:text-red-400 transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                        </div>

                        <div className="flex items-center justify-between pt-3">
                          <div className="inline-flex items-center border border-white/15">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.product.id, -1)}
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1.5 text-[#c7c0b3] hover:text-[#e8cf86] cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-3 text-xs font-medium text-[#f4f1ea]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.product.id, 1)}
                              aria-label="Increase quantity"
                              className="px-2.5 py-1.5 text-[#c7c0b3] hover:text-[#e8cf86] cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="font-sans text-xs font-medium tracking-[0.06em] text-[#e8cf86]">
                            {formatLkr(item.product.priceLkr * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={onClear}
                    className="font-sans text-[10px] tracking-[0.2em] text-[#b8b1a3]/65 uppercase hover:text-[#f4f1ea] cursor-pointer"
                  >
                    Clear Bag
                  </button>
                </div>
              )}
            </div>

            {/* Footer Checkout */}
            {items.length > 0 && (
              <div className="border-t border-white/[0.1] bg-[#060606] px-6 py-6 space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-sans text-[11px] tracking-[0.24em] text-[#9c968c] uppercase">
                    Subtotal
                  </span>
                  <span className="font-display text-2xl text-[#f2eee7] tabular-nums">
                    {formatLkr(subtotal)}
                  </span>
                </div>
                <p className="font-sans text-[11px] text-[#b8b1a3]/65">
                  Islandwide delivery fee &amp; stock confirmed via WhatsApp before payment.
                </p>
                <a
                  href={buildWhatsAppLink(orderSummaryMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full flex items-center justify-center gap-2.5 py-4 font-sans text-[11px] font-semibold tracking-[0.22em] uppercase"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                  Checkout via WhatsApp
                </a>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
