import { ArrowUpRight } from 'lucide-react'
import { BRAND_CONFIG, buildWhatsAppLink } from '../data/products'
import { DPLogo } from './DPLogo'

export function Footer() {
  const waLink = buildWhatsAppLink(
    `Hello ${BRAND_CONFIG.name}! I'd like to inquire about ordering a perfume.`
  )

  return (
    <footer id="contact" className="bg-[#060606] border-t border-white/[0.08] pt-20 pb-10">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/[0.08]">
          {/* Brand */}
          <div className="lg:col-span-5">
            <DPLogo size="md" />
            <p className="mt-6 max-w-sm font-sans text-[13px] leading-[1.8] text-[#9c968c]">
              Authentic luxury and Arabian fragrances imported directly from the UAE. Full 100ML
              flacons, 10ML decants, and islandwide courier delivery across Sri Lanka.
            </p>
            <p className="mt-5 font-serif-editorial italic text-[19px] text-[#c8a96e]">
              &ldquo;{BRAND_CONFIG.tagline}&rdquo;
            </p>
          </div>

          {/* Index */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[10px] tracking-[0.28em] text-[#9c968c] uppercase">
              Index
            </h3>
            <ul className="mt-5 space-y-3 font-sans text-[13px] text-[#d6d0c6]">
              <li><a href="#home" className="hover:text-[#c8a96e] transition-colors">Home</a></li>
              <li><a href="#collection" className="hover:text-[#c8a96e] transition-colors">Collection</a></li>
              <li><a href="#decants" className="hover:text-[#c8a96e] transition-colors">10ML Decants</a></li>
              <li><a href="#about" className="hover:text-[#c8a96e] transition-colors">Our Story</a></li>
              <li><a href="#feature" className="hover:text-[#c8a96e] transition-colors">Fragrance Notes</a></li>
            </ul>
          </div>

          {/* Social */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[10px] tracking-[0.28em] text-[#9c968c] uppercase">
              Social
            </h3>
            <ul className="mt-5 space-y-3 font-sans text-[13px] text-[#d6d0c6]">
              <li>
                <a
                  href={BRAND_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#c8a96e] transition-colors"
                >
                  Instagram
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#c8a96e] transition-colors"
                >
                  WhatsApp
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              </li>
            </ul>
          </div>

          {/* Concierge */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[10px] tracking-[0.28em] text-[#9c968c] uppercase">
              Concierge
            </h3>
            <div className="mt-5 space-y-3 font-sans text-[13px] text-[#d6d0c6]">
              <a
                href={BRAND_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#c8a96e] transition-colors tabular-nums"
              >
                {BRAND_CONFIG.whatsappFormatted} ({BRAND_CONFIG.whatsappIntl})
              </a>
              <p className="text-[#9c968c]">{BRAND_CONFIG.deliveryRegion}</p>
              <p className="text-[#9c968c]">{BRAND_CONFIG.originBadge}</p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-[10px] tracking-[0.22em] text-[#7c766d] uppercase">
          <p>© {new Date().getFullYear()} {BRAND_CONFIG.name}</p>
          <p>Authentic UAE Imports · Sri Lanka</p>
        </div>
      </div>
    </footer>
  )
}
