export const SITE = {
  name: 'Ashman Studio',
  wordmark: 'ashman.studio',
  url: 'https://www.studioashman.com',
  founder: 'Akash Manna',
  positioning: 'Wayfinding & Spatial Branding',
  heroTitle: 'Wayfinding & Spatial Branding Agency',
  heroSub:
    'We build brands from scratch: the identity, the story, and every place it lives, on screen, in print and in space. New Delhi · Dubai.',
  summary:
    'We build brand identities from scratch, along with their digital and spatial branding collateral, and we build the story each brand tells.',
  metaDescription:
    'Ashman Studio is a spatial branding studio in New Delhi and Dubai. We build brand identities from scratch, with wayfinding, signage, spatial and digital branding.',
} as const

/** Name, address, phone: one exact string, matching the Google Business Profile. */
export const NAP_PARTS = {
  name: 'Ashman Studio',
  address: 'Market No. 4, Chittaranjan Park, New Delhi 110019, India',
  phone: '+91 83830 27996',
  tel: 'tel:+918383027996',
} as const
export const NAP = `${NAP_PARTS.name}, ${NAP_PARTS.address} · ${NAP_PARTS.phone}`

/** Where the studio works, for areaServed in structured data and the Delhi NCR page. */
export const NCR_CITIES = ['Delhi', 'Gurugram', 'Noida', 'Greater Noida', 'Faridabad', 'Ghaziabad'] as const
export const AREA_SERVED = [...NCR_CITIES, 'Uttar Pradesh', 'Punjab', 'Haryana', 'Chandigarh', 'Rajasthan', 'Dubai'] as const

export type ServiceSlug = 'brand-identity' | 'wayfinding-signage' | 'spatial-branding' | 'digital-collateral'

// `short` labels project cards; `chip` is the one-word label in the hero sentence; `line` is the
// single sentence shown wherever services are listed; `page` is the service page.
export const SERVICES: { slug: ServiceSlug; name: string; short: string; chip: string; line: string; page: string }[] = [
  {
    slug: 'brand-identity',
    name: 'Brand Identity & Storytelling',
    short: 'Brand Identity',
    chip: 'Identity',
    line: 'The brand, and the story it tells.',
    page: '/services/brand-identity',
  },
  {
    slug: 'wayfinding-signage',
    name: 'Wayfinding & Signage',
    short: 'Wayfinding',
    chip: 'Wayfinding',
    line: 'Helping people find their way.',
    page: '/services/wayfinding-signage',
  },
  {
    slug: 'spatial-branding',
    name: 'Spatial Branding',
    short: 'Spatial',
    chip: 'Spaces',
    line: 'The brand, built into the space.',
    page: '/services/spatial-branding',
  },
  {
    slug: 'digital-collateral',
    name: 'Digital & Brand Collateral',
    short: 'Digital & Collateral',
    chip: 'Collateral',
    line: 'Everything the brand puts out.',
    page: '/services/digital-brand-collateral',
  },
]

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug)

export type SectorSlug = 'hospitals' | 'real-estate' | 'malls-mixed-use' | 'restaurants-cafes' | 'lifestyle-brands'

// `chip` is the short word in the homepage sentence; menus show the full `name`; `page` is the
// sector page, where there is one.
export const SECTORS: { slug: SectorSlug; name: string; chip: string; page?: string }[] = [
  { slug: 'hospitals', name: 'Hospitals', chip: 'Hospitals', page: '/sectors/hospitals' },
  { slug: 'real-estate', name: 'Real estate', chip: 'Real estate', page: '/sectors/real-estate' },
  { slug: 'malls-mixed-use', name: 'Malls & mixed-use', chip: 'Malls', page: '/sectors/malls-mixed-use' },
  { slug: 'restaurants-cafes', name: 'Restaurants & cafés', chip: 'Restaurants', page: '/sectors/restaurants' },
  { slug: 'lifestyle-brands', name: 'Lifestyle brands', chip: 'Lifestyle' },
]

export const sectorBySlug = (slug: string) => SECTORS.find((s) => s.slug === slug)

export const CTA = {
  primary: 'Start a project →',
  whatsapp: 'Chat on WhatsApp',
  reply: 'We reply within two working days.',
} as const

/** Contact form "How did you find us?" options; the API accepts only these. */
export const FOUND_VIA = ['Google search', 'Google Maps', 'Instagram', 'LinkedIn', 'Referral', 'Article/publication', 'Other'] as const

export const EMAIL = {
  work: 'work@studioashman.com',
  press: 'press@studioashman.com',
  careers: 'careers@studioashman.com',
} as const

const mapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

export const STUDIOS = [
  {
    key: 'new-delhi',
    city: 'New Delhi',
    role: 'Headquarters',
    addressLines: ['Market No. 4, Chittaranjan Park', 'New Delhi 110019', 'India'],
    shortAddress: 'Market No. 4, Chittaranjan Park',
    phone: '+91 83830 27996',
    tel: 'tel:+918383027996',
    timezone: 'IST +5:30',
    mapsUrl: mapsUrl('Market No. 4, Chittaranjan Park, New Delhi 110019, India'),
    schema: {
      streetAddress: 'Market No. 4, Chittaranjan Park',
      addressLocality: 'New Delhi',
      postalCode: '110019',
      addressCountry: 'IN',
      telephone: '+918383027996',
    },
  },
  {
    key: 'dubai',
    city: 'Dubai',
    role: 'Gulf studio',
    addressLines: ['Unit 17, Alserkal Avenue', 'Al Quoz 1, Dubai', 'United Arab Emirates'],
    shortAddress: 'Alserkal Avenue, Al Quoz 1',
    phone: '+971 56 655 2845',
    tel: 'tel:+971566552845',
    timezone: 'GST +4:00',
    mapsUrl: mapsUrl('Unit 17, Alserkal Avenue, Al Quoz 1, Dubai, UAE'),
    schema: {
      streetAddress: 'Unit 17, Alserkal Avenue, Al Quoz 1',
      addressLocality: 'Dubai',
      postalCode: '',
      addressCountry: 'AE',
      telephone: '+971566552845',
    },
  },
] as const

export const LINKS = {
  whatsapp:
    'https://wa.me/918383027996?text=Hi%20Ashman%20Studio%2C%20I%27d%20like%20to%20discuss%20a%20project.',
  linkedin: 'https://www.linkedin.com/company/131363902/',
  instagram: 'https://www.instagram.com/studio.ashman/',
} as const

export const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' } as const

/**
 * True when a content field holds real text. Empty fields, and any value still containing a
 * "[PLACEHOLDER" note, never render: their section, fact row or line is hidden instead.
 */
export const filled = (v?: string | null): v is string => !!v?.trim() && !v.includes('[PLACEHOLDER')
