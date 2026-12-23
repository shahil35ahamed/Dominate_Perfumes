import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { BRAND_CONFIG, buildWhatsAppLink } from '../data/products'

/**
 * Oval glowing gold floating WhatsApp concierge button.
 */
export function WhatsAppFloat() {
  return (
    <motion.a
      href={buildWhatsAppLink(
        `Hello ${BRAND_CONFIG.name}! I'm browsing your website and would love assistance.`
      )}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.5 }}
      aria-label={`Chat on WhatsApp (${BRAND_CONFIG.whatsappFormatted})`}
      className="btn-gold fixed bottom-6 right-6 z-[60] flex items-center gap-2.5 px-5 py-3.5"
    >
      <MessageCircle className="h-4 w-4 text-[#070706]" strokeWidth={2} />
      <span className="hidden sm:inline font-sans text-[10px] font-semibold tracking-[0.22em] uppercase">
        Concierge
      </span>
    </motion.a>
  )
}
