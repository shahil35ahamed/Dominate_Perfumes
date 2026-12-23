import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ShoppingBag, Menu, X } from 'lucide-react'
import { DPLogo } from './DPLogo'

interface NavbarProps {
  cartCount: number
  onOpenCart: () => void
  onOpenSearch: () => void
}

const NAV_LINKS = [
  { label: 'Collection', href: '#collection' },
  { label: '10ML Decants', href: '#decants' },
  { label: 'Story', href: '#about' },
  { label: 'Notes', href: '#feature' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar({ cartCount, onOpenCart, onOpenSearch }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#060606]/90 backdrop-blur-md border-b border-white/[0.08] py-3.5'
            : 'bg-gradient-to-b from-[#060606]/75 to-transparent border-b border-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Left: Official DP Emblem */}
          <a
            href="#home"
            className="transition-opacity duration-300 hover:opacity-85"
            aria-label="DOMINATE PERFUMES Home"
          >
            <DPLogo size={scrolled ? 'sm' : 'md'} />
          </a>

          {/* Center: Quiet tracked editorial nav */}
          <nav className="hidden lg:flex items-center gap-10" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 font-sans text-[11px] font-normal tracking-[0.2em] uppercase text-[#ece8e1]/72 transition-colors duration-300 hover:text-[#ece8e1]"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-[#c8a96e] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Right: Search & Bag */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search fragrances"
              className="flex h-9 w-9 items-center justify-center text-[#ece8e1]/78 transition-colors duration-300 hover:text-[#c8a96e] cursor-pointer"
            >
              <Search className="h-[17px] w-[17px]" strokeWidth={1.35} />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Open shopping bag"
              className="relative flex h-9 items-center gap-2 px-1.5 text-[#ece8e1]/82 transition-colors duration-300 hover:text-[#c8a96e] cursor-pointer"
            >
              <ShoppingBag className="h-[17px] w-[17px]" strokeWidth={1.35} />
              <span className="hidden sm:inline font-sans text-[10px] tracking-[0.18em] uppercase tabular-nums">
                Bag ({cartCount})
              </span>
              {cartCount > 0 && (
                <span className="sm:hidden absolute top-0.5 right-0 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-[#c8a96e] px-1 text-[9px] font-semibold text-[#060606]">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 items-center justify-center text-[#ece8e1]/85 lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" strokeWidth={1.35} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[70] bg-[#060606]/98 backdrop-blur-xl lg:hidden flex flex-col"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <DPLogo size="sm" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-9 w-9 items-center justify-center text-[#ece8e1]/80"
              >
                <X className="h-5 w-5" strokeWidth={1.35} />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-6 px-8">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  className="font-display text-4xl tracking-[0.04em] text-[#ece8e1] border-b border-white/[0.06] pb-4 flex items-baseline justify-between"
                >
                  <span>{link.label}</span>
                  <span className="font-sans text-[10px] tracking-[0.2em] text-[#c8a96e]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="px-8 pb-10 font-sans text-[10px] tracking-[0.26em] text-[#9c968c] uppercase">
              Direct UAE Imports · Islandwide Sri Lanka
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
