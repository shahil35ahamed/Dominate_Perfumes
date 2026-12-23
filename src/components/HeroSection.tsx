import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { BRAND_CONFIG } from '../data/products'

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const mainVideoRef = useRef<HTMLVideoElement>(null)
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
    const video = mainVideoRef.current
    if (!video) return
    video.muted = true
    const playPromise = video.play()
    if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(() => {})
  }, [])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] lg:h-[100svh] lg:max-h-[940px] lg:min-h-[620px] w-full overflow-hidden bg-[#040404] flex flex-col justify-between"
    >
      {/* Layer 1: Wide blurred ambient golden smoke backdrop eliminating any dead black gap */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-55"
        style={{
          backgroundImage: "url('/images/hero-smoke-bg.jpg')",
          transform: `scale(${1.05 + scrollProgress * 0.06})`,
        }}
      />

      {/* Full-bleed video background, cropped to fill the hero at every viewport size */}
      <video
        ref={mainVideoRef}
        src="/videos/hero.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[68%_center]"
      />

      {/* Darken the left side for text contrast while keeping the video visible edge to edge */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#040404]/90 via-[#040404]/45 to-[#040404]/10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#040404]/75 to-transparent" />

      {/* Main content sits above the video, with room for its subject on the right */}
      <div className="relative z-20 mx-auto flex flex-1 w-full max-w-[1440px] items-center px-6 sm:px-10 lg:px-14 pt-24 pb-8 lg:pt-24 lg:pb-6">
        <div className="w-full max-w-[820px]">
          {/* Left Column: Sharp Editorial Headline + Oval Gold Buttons */}
          <div className="relative z-20">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-sans text-[10px] sm:text-[11px] tracking-[0.34em] text-[#d4b679] uppercase"
            >
              Direct UAE Imports · Colombo, Sri Lanka
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 sm:mt-5 font-display text-[clamp(2.85rem,6vw,5.4rem)] leading-[0.96] tracking-[-0.01em] text-[#f2eee7] drop-shadow-[0_6px_30px_rgba(0,0,0,0.85)]"
            >
              <span className="block italic text-[#ece8e1]/92">Don&apos;t Just Smell Good.</span>
              <span className="mt-1.5 block not-italic tracking-[0.015em] text-[#d4b679] lg:whitespace-nowrap">
                Dominate the Room.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-[460px] font-sans text-[13px] sm:text-[14px] leading-[1.8] text-[#bfb8ab]"
            >
              {BRAND_CONFIG.subTagline} Authentic full flacons and travel-ready 10ML decants,
              dispatched islandwide.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 sm:mt-9 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <a
                href="#collection"
                className="btn-gold inline-flex items-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 font-sans text-[11px] tracking-[0.22em] uppercase"
              >
                Shop Collection
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
              <a
                href="#about"
                className="btn-gold-outline inline-flex items-center justify-center px-7 sm:px-8 py-3.5 sm:py-4 font-sans text-[11px] tracking-[0.22em] uppercase"
              >
                Our House Story
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Metadata Rail — stays comfortably above the fold */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14 pb-5 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4 font-sans text-[10px] tracking-[0.24em] text-[#9c968c] uppercase">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span>Est. Curations · 08 Icons</span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span>100% Authentic Guaranteed</span>
          </div>
          <a
            href="#collection"
            className="hidden sm:inline pr-28 lg:pr-36 hover:text-[#d4b679] transition-colors"
          >
            Scroll to Explore ↓
          </a>
        </div>
      </div>
    </section>
  )
}
