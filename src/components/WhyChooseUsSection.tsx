import { motion } from 'framer-motion'
import { ShieldCheck, Plane, Gem, Truck } from 'lucide-react'

const FEATURES = [
  {
    index: '01',
    icon: ShieldCheck,
    title: 'Authentic Fragrances',
    description: '100% genuine sealed bottles and clean decants sourced without compromise.',
  },
  {
    index: '02',
    icon: Plane,
    title: 'Direct UAE Imports',
    description: 'Curated releases brought directly from trusted suppliers in the UAE.',
  },
  {
    index: '03',
    icon: Gem,
    title: 'Selective Curation',
    description: 'Chosen for longevity, sillage, and distinctive presence — not volume.',
  },
  {
    index: '04',
    icon: Truck,
    title: 'Islandwide Delivery',
    description: 'Protected courier dispatch to every district across Sri Lanka.',
  },
]

export function WhyChooseUsSection() {
  return (
    <section className="relative bg-[#09090a] border-y border-white/[0.08]">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/[0.08]">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: idx * 0.06 }}
                className="group p-8 sm:p-10 lg:p-11 transition-colors duration-300 hover:bg-[#0e0e10]"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className="h-5 w-5 text-[#c8a96e] transition-transform duration-300 group-hover:scale-105"
                    strokeWidth={1.25}
                  />
                  <span className="font-sans text-[10px] tracking-[0.22em] text-[#7c766d] tabular-nums">
                    {feat.index}
                  </span>
                </div>
                <h3 className="mt-8 font-display text-[26px] leading-tight text-[#f2eee7]">
                  {feat.title}
                </h3>
                <p className="mt-3 font-sans text-[13px] leading-[1.75] text-[#9c968c]">
                  {feat.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
