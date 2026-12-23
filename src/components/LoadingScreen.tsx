import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

interface LoadingScreenProps {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false)
      setTimeout(onComplete, 600)
    }, 1700)
    return () => clearTimeout(t)
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#040404]"
        >
          {/* Ambient warm glow behind rotating emblem */}
          <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.16)_0%,transparent_70%)] blur-2xl" />

          {/* Smooth Rotating DP Logo with Golden Ring */}
          <div className="relative flex items-center justify-center" style={{ perspective: '900px' }}>
            {/* Delicate rotating outer orbital ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
              className="absolute h-36 w-36 sm:h-40 sm:w-40 rounded-full border border-transparent border-t-[#e8cf86]/80 border-r-[#d4af37]/30"
            />
            <motion.img
              src="/images/dp-logo.png"
              alt="DOMINATE PERFUMES"
              initial={{ opacity: 0, scale: 0.88, rotateY: 0 }}
              animate={{ opacity: 1, scale: 1, rotateY: 360 }}
              transition={{
                opacity: { duration: 0.5 },
                scale: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                rotateY: { duration: 2.2, repeat: Infinity, ease: 'linear' },
              }}
              className="h-28 w-28 sm:h-32 sm:w-32 rounded-full object-cover ring-1 ring-[#d4af37]/45 shadow-[0_0_32px_rgba(212,175,55,0.28)]"
            />
          </div>

          {/* Glowing Gold Loading Bar */}
          <div className="relative mt-9 h-[2px] w-48 sm:w-56 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#b8912d] via-[#f6e3a8] to-[#d4af37] shadow-[0_0_12px_rgba(232,207,134,0.85)]"
            />
          </div>

          {/* Tagline Under Loading Bar */}
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="mt-4 font-display text-[20px] sm:text-[24px] tracking-[0.22em] text-[#e8cf86] uppercase"
          >
            Dominate the Room
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
