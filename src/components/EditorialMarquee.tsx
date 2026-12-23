const ITEMS = [
  '100% Authentic Fragrances',
  'Direct Imports From UAE',
  '10ML Precision Decants',
  'Islandwide Delivery · Sri Lanka',
  'Private WhatsApp Concierge',
]

export function EditorialMarquee() {
  const repeated = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS]

  return (
    <div
      className="relative overflow-hidden border-y border-white/[0.08] bg-[#09090a] py-4"
      aria-label="Brand assurances"
    >
      <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
        {repeated.map((label, idx) => (
          <span
            key={idx}
            className="inline-flex items-center gap-12 font-sans text-[10px] tracking-[0.3em] text-[#9c968c] uppercase"
          >
            <span>{label}</span>
            <span className="h-1 w-1 rotate-45 bg-[#c8a96e]/70" />
          </span>
        ))}
      </div>
    </div>
  )
}
