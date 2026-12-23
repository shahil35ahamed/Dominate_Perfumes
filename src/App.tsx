import { useCallback, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { PerfumeProduct } from './data/products'
import { LoadingScreen } from './components/LoadingScreen'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { EditorialMarquee } from './components/EditorialMarquee'
import { CollectionSection } from './components/CollectionSection'
import { DecantSection } from './components/DecantSection'
import { BrandStorySection } from './components/BrandStorySection'
import { WhyChooseUsSection } from './components/WhyChooseUsSection'
import { FragranceNotesSection } from './components/FragranceNotesSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { FinalCTASection } from './components/FinalCTASection'
import { Footer } from './components/Footer'
import { ProductModal } from './components/ProductModal'
import { CartDrawer, type CartItem } from './components/CartDrawer'
import { SearchOverlay } from './components/SearchOverlay'
import { WhatsAppFloat } from './components/WhatsAppFloat'

export function App() {
  const [loaded, setLoaded] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<PerfumeProduct | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [cart, setCart] = useState<CartItem[]>([])
  const [toast, setToast] = useState<string | null>(null)

  const handleLoadComplete = useCallback(() => setLoaded(true), [])

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr))
    }, 2600)
  }

  const handleAddToCart = (product: PerfumeProduct, variant: '100ML') => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id && i.variant === variant)
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.variant === variant
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      }
      return [...prev, { product, variant, quantity: 1 }]
    })
    showToast(`${product.name} added to your bag`)
  }

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.product.id === id ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    )
  }

  const handleRemove = (id: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== id))
  }

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <div className="relative min-h-screen bg-[#060606] text-[#ece8e1]">
      {/* Subtle global luxury film grain */}
      <div className="film-grain pointer-events-none fixed inset-0 z-[30]" />

      {/* Preloader Curtain */}
      {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}

      {/* Main Experience */}
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main>
        <HeroSection />
        <EditorialMarquee />
        <CollectionSection
          onSelectProduct={setSelectedProduct}
          onAddToCart={handleAddToCart}
        />
        <DecantSection />
        <BrandStorySection />
        <WhyChooseUsSection />
        <FragranceNotesSection onSelectProduct={setSelectedProduct} />
        <TestimonialsSection />
        <FinalCTASection />
      </main>

      <Footer />

      {/* Interactive Overlays */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={() => setCart([])}
      />

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setSelectedProduct}
      />

      <WhatsAppFloat />

      {/* Subtle Add-to-Bag Notification Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[95] flex items-center gap-3 border border-[#d4af37]/50 bg-[#0b0b0e]/95 px-6 py-3.5 shadow-[0_14px_40px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#e8cf86]" />
            <span className="font-sans text-[11px] tracking-[0.2em] text-[#f4f1ea] uppercase">
              {toast}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
