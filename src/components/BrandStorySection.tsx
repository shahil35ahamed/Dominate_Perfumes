import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BRAND_CONFIG } from '../data/products'

gsap.registerPlugin(ScrollTrigger)

export function BrandStorySection() {
  const mediaRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const v = mediaRef.current
    if (v) {
      v.muted = true
      const p = v.play()
      if (p && typeof p.catch === 'function') p.catch(() => {})
    }

    if (!v || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        v,
        { y: 20, scale: 1.04 },
        {
          y: -20,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#060606] py-24 sm:py-32 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left Manifesto */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            <p className="font-sans text-[10px] tracking-[0.34em] text-[#c8a96e] uppercase">
              03 — The House
            </p>

            <h2 className="mt-4 font-display text-[40px] sm:text-[54px] lg:text-[60px] leading-[0.98] text-[#f2eee7]">
              More Than a Fragrance.
              <span className="block italic text-[#c8a96e] mt-1">It&apos;s a Presence.</span>
            </h2>

            <p className="mt-7 font-serif-editorial text-[22px] sm:text-[25px] leading-[1.55] text-[#dad4c9] font-light">
              Curated for individuals who understand that scent enters the room before you speak.
            </p>

            <p className="mt-5 font-sans text-[13.5px] leading-[1.9] text-[#9c968c] max-w-xl">
              {BRAND_CONFIG.name} brings directly imported, 100% authentic Middle Eastern and
              modern luxury perfumes from the UAE straight to Sri Lanka. Every bottle in our
              permanent curation is selected strictly for projection, depth, and unmistakable
              character — never watered down, never compromised.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-8 border-t border-white/[0.08] pt-8 max-w-md">
              <div>
                <p className="font-display text-4xl text-[#f2eee7] tabular-nums">100%</p>
                <p className="mt-1.5 font-sans text-[10px] tracking-[0.22em] text-[#9c968c] uppercase">
                  Authentic Guarantee
                </p>
              </div>
              <div>
                <p className="font-display text-4xl text-[#c8a96e]">UAE → LK</p>
                <p className="mt-1.5 font-sans text-[10px] tracking-[0.22em] text-[#9c968c] uppercase">
                  Direct Import Line
                </p>
              </div>
            </div>

            <div className="mt-10">
              <a
                href="#collection"
                className="btn-gold inline-flex items-center justify-center px-8 py-4 font-sans text-[11px] tracking-[0.22em] uppercase"
              >
                Explore the Permanent Collection
              </a>
            </div>
          </motion.div>

          {/* Right Featured Video Plate · Liquid Brun */}
          <div className="lg:col-span-6 relative">
            <div className="relative overflow-hidden aspect-[3/4] sm:aspect-[4/5] bg-[#060606] max-w-[490px] mx-auto lg:ml-auto lg:mr-0 border border-white/[0.08]">
              <video
                ref={mediaRef}
                src="/videos/liquid-brun.mp4"
                poster="/images/liquid-brun.jpg"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-label="Liquid Brun fragrance pouring and closing lid cinematic video"
                className="h-full w-full object-cover object-center contrast-[1.06] saturate-[0.98] will-change-transform"
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#060606]/45 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060606]/85 via-[#060606]/35 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between font-sans text-[10px] tracking-[0.26em] text-[#ece8e1]/85 uppercase">
                <span>Featured Plate · Liquid Brun</span>
                <span className="text-[#c8a96e]">French Avenue</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
