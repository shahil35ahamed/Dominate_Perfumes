// =============================================================================
// EDITABLE BRAND & CATALOG CONFIGURATION — DOMINATE PERFUMES
// Update product details, prices (LKR), decant prices, reviews, and links here.
// Initial 8 products and LKR prices are taken directly from @dominate_perfumes.
// No stock counts or fake customer reviews are invented.
// =============================================================================

export const BRAND_CONFIG = {
  name: 'DOMINATE PERFUMES',
  shortName: 'DOMINATE',
  tagline: "Don't Just Smell Good. Dominate the Room.",
  subTagline: 'Discover authentic luxury fragrances imported directly from the UAE.',
  whatsappLocal: '0740931154',
  whatsappFormatted: '074 093 1154',
  whatsappIntl: '+94740931154',
  whatsappUrl: 'https://wa.me/94740931154',
  instagramHandle: '@dominate_perfumes',
  instagramUrl: 'https://www.instagram.com/dominate_perfumes/', // Update if handle URL differs
  deliveryRegion: 'Islandwide Delivery Across Sri Lanka',
  originBadge: 'Direct UAE Imports · 100% Authentic',
  emailPlaceholder: 'concierge@dominateperfumes.lk', // Editable contact placeholder
  locationLabel: 'Sri Lanka · Islandwide Courier',
} as const

export type FragranceCategory =
  | "Men's Fragrances"
  | "Women's Fragrances"
  | 'Unisex Fragrances'
  | 'Arabic Perfumes'
  | 'Luxury Collections'

export const PRODUCT_CATEGORIES: ('All' | FragranceCategory)[] = [
  'All',
  "Men's Fragrances",
  "Women's Fragrances",
  'Unisex Fragrances',
  'Arabic Perfumes',
  'Luxury Collections',
]

export interface FragranceNotes {
  top: string
  heart: string
  base: string
}

export interface PerfumeProduct {
  id: string
  name: string
  brand: string
  sizeMl: number
  priceLkr: number
  /** Leave null until official 10ML decant pricing is confirmed (displays WhatsApp inquiry). */
  decantPriceLkr: number | null
  category: FragranceCategory
  secondaryCategories: FragranceCategory[]
  image: string
  video?: string
  accentHex: string
  description: string
  notes: FragranceNotes
  /** Editable status label — kept neutral so no stock availability is fabricated. */
  availabilityNote: string
}

export const PRODUCTS: PerfumeProduct[] = [
  {
    id: 'hawas-ice',
    name: 'Hawas Ice',
    brand: 'Rasasi',
    sizeMl: 100,
    priceLkr: 8450,
    decantPriceLkr: null,
    category: "Men's Fragrances",
    secondaryCategories: ['Arabic Perfumes'],
    image: '/images/hawas-ice.jpg',
    video: '/images/Pouring_and_filling_scent_bottle_5a720fe3.mp4',
    accentHex: '#4f9be8',
    description:
      'Crisp frozen freshness wrapped in aromatic depth — an iconic modern UAE release curated for commanding daytime and evening wear.',
    notes: {
      top: 'Crisp Citrus · Frozen Apple · Bergamot (editable)',
      heart: 'Aromatic Spices · Orange Blossom · Cardamom (editable)',
      base: 'Ambergris · Musk · Driftwood (editable)',
    },
    availabilityNote: 'Confirm via WhatsApp',
  },
  {
    id: 'hawas-chrome',
    name: 'Hawas Chrome',
    brand: 'Rasasi',
    sizeMl: 100,
    priceLkr: 9350,
    decantPriceLkr: null,
    category: 'Luxury Collections',
    secondaryCategories: ["Men's Fragrances", 'Arabic Perfumes'],
    image: '/images/hawas-chrome.jpg',
    accentHex: '#c9cfd6',
    description:
      'Sculpted metallic elegance with polished aromatic intensity. Imported directly from the UAE for lovers of refined statement scents.',
    notes: {
      top: 'Edit top notes in src/data/products.ts',
      heart: 'Edit heart notes in src/data/products.ts',
      base: 'Edit base notes in src/data/products.ts',
    },
    availabilityNote: 'Confirm via WhatsApp',
  },
  {
    id: 'rayhaan-lion',
    name: 'Rayhaan Lion',
    brand: 'Rayhaan',
    sizeMl: 100,
    priceLkr: 6799,
    decantPriceLkr: null,
    category: 'Arabic Perfumes',
    secondaryCategories: ["Men's Fragrances", 'Luxury Collections'],
    image: '/images/rayhaan-lion.jpg',
    accentHex: '#d4af37',
    description:
      'Crowned in an obsidian-and-gold sculpted lion silhouette, crafted for unmistakable presence and bold evening projection.',
    notes: {
      top: 'Edit top notes in src/data/products.ts',
      heart: 'Edit heart notes in src/data/products.ts',
      base: 'Edit base notes in src/data/products.ts',
    },
    availabilityNote: 'Confirm via WhatsApp',
  },
  {
    id: 'rayhaan-wolf',
    name: 'Rayhaan Wolf',
    brand: 'Rayhaan',
    sizeMl: 100,
    priceLkr: 6550,
    decantPriceLkr: null,
    category: "Men's Fragrances",
    secondaryCategories: ['Arabic Perfumes'],
    image: '/images/rayhaan-wolf.jpg',
    accentHex: '#8d929b',
    description:
      'Dark monochromatic power encapsulated in obsidian glass with a sculpted gunmetal wolf relief emblem.',
    notes: {
      top: 'Edit top notes in src/data/products.ts',
      heart: 'Edit heart notes in src/data/products.ts',
      base: 'Edit base notes in src/data/products.ts',
    },
    availabilityNote: 'Confirm via WhatsApp',
  },
  {
    id: 'liquid-brun',
    name: 'Liquid Brun',
    brand: 'French Avenue',
    sizeMl: 100,
    priceLkr: 12150,
    decantPriceLkr: null,
    category: 'Unisex Fragrances',
    secondaryCategories: ['Luxury Collections', 'Arabic Perfumes'],
    image: '/images/liquid-brun.jpg',
    video: '/videos/liquid-brun.mp4',
    accentHex: '#c67c43',
    description:
      'Warm cognac-amber luxury bottled in faceted bronze glass — opulent, smooth, and tailored for unforgettable nights.',
    notes: {
      top: 'Edit top notes in src/data/products.ts',
      heart: 'Edit heart notes in src/data/products.ts',
      base: 'Edit base notes in src/data/products.ts',
    },
    availabilityNote: 'Confirm via WhatsApp',
  },
  {
    id: 'asad-bourbon',
    name: 'Asad Bourbon',
    brand: 'Lattafa',
    sizeMl: 100,
    priceLkr: 8999,
    decantPriceLkr: null,
    category: 'Arabic Perfumes',
    secondaryCategories: ["Men's Fragrances", 'Unisex Fragrances'],
    image: '/images/asad-bourbon.jpg',
    accentHex: '#a53a3d',
    description:
      'Deep crimson-and-bronze grandeur expressing rich warmth and commanding sophistication in every spray.',
    notes: {
      top: 'Edit top notes in src/data/products.ts',
      heart: 'Edit heart notes in src/data/products.ts',
      base: 'Edit base notes in src/data/products.ts',
    },
    availabilityNote: 'Confirm via WhatsApp',
  },
  {
    id: 'asad-elixir',
    name: 'Asad Elixir',
    brand: 'Lattafa',
    sizeMl: 100,
    priceLkr: 9699,
    decantPriceLkr: null,
    category: 'Luxury Collections',
    secondaryCategories: ["Men's Fragrances", 'Arabic Perfumes'],
    image: '/images/asad-elixir.jpg',
    accentHex: '#d9d9df',
    description:
      'Intense dark elegance wrapped in sculpted obsidian and silver metalwork — built to linger long after you leave the room.',
    notes: {
      top: 'Edit top notes in src/data/products.ts',
      heart: 'Edit heart notes in src/data/products.ts',
      base: 'Edit base notes in src/data/products.ts',
    },
    availabilityNote: 'Confirm via WhatsApp',
  },
  {
    id: 'vulcan-feu',
    name: 'Vulcan Feu',
    brand: 'French Avenue',
    sizeMl: 100,
    priceLkr: 12100,
    decantPriceLkr: null,
    category: 'Unisex Fragrances',
    secondaryCategories: ['Luxury Collections', "Women's Fragrances"],
    image: '/images/vulcan-feu.jpg',
    accentHex: '#25b8d4',
    description:
      'Striking luminous turquoise flacon adorned with metallic serpent detailing — a fearless centerpiece in the DOMINATE curation.',
    notes: {
      top: 'Edit top notes in src/data/products.ts',
      heart: 'Edit heart notes in src/data/products.ts',
      base: 'Edit base notes in src/data/products.ts',
    },
    availabilityNote: 'Confirm via WhatsApp',
  },
]

export interface HeroMood {
  id: string
  label: string
  subtitle: string
  liquidColor: string
  accentColor: string
  bottleLabel: string
}

export const HERO_MOODS: HeroMood[] = [
  {
    id: 'signature-gold',
    label: 'Signature Elixir',
    subtitle: 'Obsidian glass · Molten champagne amber',
    liquidColor: '#c98e2c',
    accentColor: '#e8cf86',
    bottleLabel: 'DOMINATE',
  },
  {
    id: 'cognac-noir',
    label: 'Amber Reserve',
    subtitle: 'Warm bronze · Deep nocturnal glow',
    liquidColor: '#8d3b23',
    accentColor: '#d98a5b',
    bottleLabel: 'RESERVE',
  },
  {
    id: 'royal-oud',
    label: 'Velvet Oud',
    subtitle: 'Smoked honey · Metallic antique gold',
    liquidColor: '#9c6e21',
    accentColor: '#d4af37',
    bottleLabel: 'ELIXIR',
  },
]

// EDITABLE: Replace these placeholder entries with verified real customer reviews.
export interface ReviewPlaceholder {
  id: string
  slotLabel: string
  placeholderQuote: string
  customerLabel: string
  cityPlaceholder: string
  ratingPlaceholder: number
}

export const REVIEW_PLACEHOLDERS: ReviewPlaceholder[] = [
  {
    id: 'review-1',
    slotLabel: 'Verified Review Slot 01',
    placeholderQuote:
      'Replace with a verified customer quote describing scent longevity, authenticity, and delivery experience across Sri Lanka.',
    customerLabel: '[Customer Name]',
    cityPlaceholder: '[City · Sri Lanka]',
    ratingPlaceholder: 5,
  },
  {
    id: 'review-2',
    slotLabel: 'Verified Review Slot 02',
    placeholderQuote:
      'Replace with a verified review from a 10ML decant or full-bottle order placed through @dominate_perfumes or WhatsApp.',
    customerLabel: '[Customer Name]',
    cityPlaceholder: '[City · Sri Lanka]',
    ratingPlaceholder: 5,
  },
  {
    id: 'review-3',
    slotLabel: 'Verified Review Slot 03',
    placeholderQuote:
      'Replace with a verified customer testimonial highlighting packaging quality, direct UAE sourcing, and signature projection.',
    customerLabel: '[Customer Name]',
    cityPlaceholder: '[City · Sri Lanka]',
    ratingPlaceholder: 5,
  },
]

export function formatLkr(amount: number): string {
  return `Rs ${amount.toLocaleString('en-LK')}`
}

export function buildWhatsAppLink(message: string): string {
  return `${BRAND_CONFIG.whatsappUrl}?text=${encodeURIComponent(message)}`
}
