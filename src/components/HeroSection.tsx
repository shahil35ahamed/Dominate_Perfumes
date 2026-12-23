import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { BRAND_CONFIG } from '../data/products'

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const prog = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height)))
      setScrollProgress(prog)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    const playPromise = v.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {})
    }
  }, [])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#040404] flex items-end lg:items-center"
    >
      {/* Subtle architectural dark-stone radial warmth behind the video edge */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_50%,rgba(165,124,62,0.12)_0%,rgba(6,6,6,0)_52%)]" />

      {/* Full-height cinematic hero video — seamless feathered obsidian blend */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 flex w-full lg:w-[58%] xl:w-[54%] items-center justify-center lg:justify-end"
        style={{
          transform: `translate3d(0, ${scrollProgress * 28}px, 0) scale(${1 + scrollProgress * 0.035})`,
        }}
      >
        <div className="relative h-full w-full flex items-center justify-center lg:justify-end">
          <video
            ref={videoRef}
            src="/videos/hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label="Dominate Perfumes signature bottle in rising golden smoke"
            className="h-full w-full object-cover object-center lg:object-contain lg:object-right contrast-[1.06] saturate-[0.95]"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 12%, black 32%, black 92%, transparent 100%)',
              maskImage:
                'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 12%, black 32%, black 92%, transparent 100%)',
            }}
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#040404] via-[#040404]/55 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#060606] via-[#040404]/75 to-transparent" />
        </div>
      </div>

      {/* Left readability scrim (quiet, natural, no murky overlay) */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#040404] via-[#040404]/72 to-transparent lg:via-[#040404]/45" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[#060606] to-transparent lg:hidden" />

      {/* Editorial Foreground */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-36 pb-16 sm:pb-24 lg:pt-28 lg:pb-20">
        <div className="max-w-[680px]">
          {/* Micro Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans text-[10px] sm:text-[11px] tracking-[0.34em] text-[#c8a96e] uppercase"
          >
            Direct UAE Imports · Colombo, Sri Lanka
          </motion.p>

          {/* Haute Couture Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-[52px] sm:text-[72px] lg:text-[86px] xl:text-[98px] leading-[0.94] tracking-[-0.01em] text-[#f2eee7]"
          >
            <span className="block italic text-[#ece8e1]/90">Don&apos;t Just</span>
            <span className="block italic text-[#ece8e1]/90">Smell Good.</span>
            <span className="mt-2 block not-italic tracking-[0.02em] text-[#c8a96e]">
              Dominate the Room.
            </span>
          </motion.h1>

          {/* Quiet Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-[440px] font-sans text-[13px] sm:text-[14px] leading-[1.85] text-[#aba499]"
          >
            {BRAND_CONFIG.subTagline} Authentic full flacons and travel-ready 10ML decants,
            dispatched islandwide.
          </motion.p>

          {/* Restrained Action Pair */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-7"
          >
            <a
              href="#collection"
              className="btn-gold inline-flex items-center gap-3 px-8 py-4 font-sans text-[11px] font-medium tracking-[0.22em] uppercase"
            >
              Shop Collection
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>
            <a
              href="#about"
              className="btn-gold-outline inline-flex items-center justify-center px-8 py-4 font-sans text-[11px] tracking-[0.22em] uppercase"
            >
              Our House Story
            </a>
          </motion.div>
        </div>

        {/* Bottom Architectural Metadata Strip */}
        <div className="mt-16 lg:mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5 font-sans text-[10px] tracking-[0.24em] text-[#9c968c] uppercase">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>Est. Curations · 08 Icons</span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span>100% Authentic Guaranteed</span>
          </div>
          <a href="#collection" className="hidden sm:inline hover:text-[#c8a96e] transition-colors">
            Scroll to Explore ↓
          </a>
        </div>
      </div>
    </section>
  )
}
