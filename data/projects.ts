import { filled, type SectorSlug, type ServiceSlug } from '@/lib/site'

export { filled }

export interface ProjectImage {
  src: string
  alt: string
  caption?: string
  type?: 'hero' | 'gallery' | 'detail' | 'diagram' | 'process'
  section?: StorySection
  position?: string
}

export interface ProjectSection {
  eyebrow?: string
  title?: string
  text?: string
  images?: ProjectImage[]
  layout?: 'full' | 'split' | 'grid' | 'text-only'
}

export type ProjectStatus = 'built' | 'in-progress' | 'concept'
export type StorySection = 'overview' | 'identity' | 'spatial' | 'digital'

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  built: 'Built',
  'in-progress': 'In progress',
  concept: 'Concept',
}
export interface Project {
  slug: string
  number: string
  title: string
  shortTitle?: string
  category: string
  services: ServiceSlug[]
  sector: string
  // Hero and /work sector filters; tag only from facts in the project's own data or copy.
  // The first sector is the project's primary one: the homepage chip shows it while the slide is up.
  sectors: SectorSlug[]
  // The service the homepage chip shows for this project; defaults to services[0]
  primaryService?: ServiceSlug
  // object-position for the homepage hero image (where the subject sits), e.g. '60% 40%'
  focal?: string
  tagline?: string // one line on what we did, shown on cards and as the story hook
  // Search: the page title reads "[title]: [seoService], [city]"; seoDescription is 140–155 characters
  seoService: string
  seoDescription: string
  location?: string
  year?: string
  client?: string
  status: ProjectStatus
  role?: string
  scope?: string[]
  description?: string
  introduction?: string
  hero: ProjectImage
  images: ProjectImage[]
  sections?: ProjectSection[]
  featured?: boolean
  // Story fields. Leave any of these (and client, location, year) unset until you have the
  // real text; the story page hides whatever isn't filled.
  hook?: string
  brief?: string
  story?: string
  identityText?: string
  spatialText?: string
  digitalText?: string
  outcome?: string
}

const STORIES: Project[] = [
  {
    slug: 'regency-hospital',
    number: '01',
    title: 'Regency Kanpur Hospital',
    category: 'Wayfinding · Signage',
    tagline: 'Bilingual wayfinding concept and a gate, drop-off and corridor sign family for a hospital campus',
    seoService: 'Hospital Wayfinding Concept',
    seoDescription: 'Bilingual Hindi and English wayfinding concept for Regency Kanpur Hospital: gate, drop-off, corridor and facade sign boards for a hospital campus.',
    services: ['wayfinding-signage', 'spatial-branding'],
    sector: 'Healthcare',
    sectors: ['hospitals'],
    focal: '50% 20%',
    location: 'Kanpur',
    year: '2026',
    status: 'concept',
    hero: {
      src: '/projects/regency-kanpur-hospital/regency-kanpur-hospital-wayfinding-concept-cover-kanpur.jpg',
      alt: 'Regency Kanpur Hospital signage and wayfinding concept: night elevation with the REGENCY KANPUR T3 crown, red R+ symbol and EMERGENCY sign',
      type: 'hero',
      position: '72% 50%',
    },
    images: [
      { src: '/projects/regency-kanpur-hospital/regency-kanpur-hospital-wayfinding-design-objective-kanpur.jpg', alt: 'Design objective — guide people from the city, through the campus and back, for every kind of visitor', type: 'process', section: 'overview' },
      { src: '/projects/regency-kanpur-hospital/regency-kanpur-hospital-bilingual-sign-typography-kanpur.jpg', alt: 'Typography — Open Sans for English and Mukta for Hindi', type: 'process', section: 'identity' },
      { src: '/projects/regency-kanpur-hospital/regency-kanpur-hospital-visual-strategy-kanpur.jpg', alt: 'Visual strategy — Kanpur culture in black and white photographs on red and brown', type: 'process', section: 'overview' },
      { src: '/projects/regency-kanpur-hospital/regency-kanpur-hospital-design-inspiration-kanpur.jpg', alt: 'Design inspiration — the Ganga ghats, Kanpur\'s festivals and performance arts, and the Leather City\'s craft', type: 'process', section: 'overview' },
      { src: '/projects/regency-kanpur-hospital/regency-kanpur-hospital-colour-coded-hospital-zones-kanpur.jpg', alt: 'Colour identity — a colour pair for each core: OPD, IPD, Emergency and Diagnosis', type: 'process', section: 'identity' },
      { src: '/projects/regency-kanpur-hospital/regency-kanpur-hospital-facade-signage-visibility-map-kanpur.jpg', alt: 'External strategy — facade range map showing visibility radius and view cones around the hospital', type: 'process', section: 'spatial' },
      { src: '/projects/regency-kanpur-hospital/regency-kanpur-hospital-hospital-facade-signage-kanpur.jpg', alt: 'Facade signage — hospital, brand and arrival elements on the day elevation', type: 'process', section: 'spatial' },
      { src: '/projects/regency-kanpur-hospital/regency-kanpur-hospital-vehicular-directional-sign-emergency-pylon-kanpur.jpg', alt: 'EXT-DR01 vehicular directional sign — gate number and 24 x 7 Emergency pylon with exploded view', type: 'process', section: 'spatial' },
      { src: '/projects/regency-kanpur-hospital/regency-kanpur-hospital-bilingual-opd-drop-off-sign-kanpur.jpg', alt: 'EXT-DR02 drop-off sign — bilingual OPD drop-off pylon with a parking panel', type: 'process', section: 'spatial' },
      { src: '/projects/regency-kanpur-hospital/regency-kanpur-hospital-hanging-reception-opd-signs-kanpur.jpg', alt: 'INT-DR01 and INT-DR02 hanging signs — Reception and OPD Register panels with dimensions and in-situ views', type: 'process', section: 'spatial' },
      { src: '/projects/regency-kanpur-hospital/regency-kanpur-hospital-bilingual-corridor-directional-sign-kanpur.jpg', alt: 'INT-DR03 corridor directional sign — bilingual directions ending with the floor number', type: 'process', section: 'spatial' },
    ],
    featured: true,
  },
  {
    slug: 'artnest-studio',
    number: '02',
    title: 'ArtNest Studio',
    category: 'Brand Identity · Visual Communication',
    tagline: 'Brand identity for a community art studio',
    seoService: 'Brand Identity',
    seoDescription: 'Mascot-led brand identity for ArtNest Studio, a community art studio in Faridabad: wordmark, bird mascot, colours, social posts, cards and merchandise.',
    services: ['brand-identity', 'digital-collateral'],
    sector: 'Creative education',
    sectors: ['lifestyle-brands'],
    focal: '50% 50%',
    location: 'Charmwood Village, Faridabad',
    client: 'ArtNest Studio',
    status: 'built',
    hero: {
      src: '/projects/artnest-studio/artnest-studio-brand-identity-cover-faridabad.jpg',
      alt: 'ArtNest Studio wordmark on green, surrounded by four poses of the bird mascot',
      type: 'hero',
    },
    images: [
      { src: '/projects/artnest-studio/artnest-studio-brand-identity-about-faridabad.jpg', alt: 'About ArtNest Studio — a community-driven creative space for children and adults', type: 'process', section: 'overview' },
      { src: '/projects/artnest-studio/artnest-studio-wordmark-faridabad.jpg', alt: 'Wordmark — primary, outline and bordered versions with safe space and construction grid', type: 'process', section: 'identity' },
      { src: '/projects/artnest-studio/artnest-studio-bird-mascot-poses-faridabad.jpg', alt: 'Mascot — six poses of the green bird on alternating brand colour tiles', type: 'process', section: 'identity' },
      { src: '/projects/artnest-studio/artnest-studio-colour-palette-faridabad.jpg', alt: 'Colour palette — brand colours, mascot colours and the wordmark on each colour', type: 'process', section: 'identity' },
      { src: '/projects/artnest-studio/artnest-studio-typography-faridabad.jpg', alt: 'Typography — Baileywick JF Gothic for headings and Acumin Variable Concept for body text', type: 'process', section: 'identity' },
      { src: '/projects/artnest-studio/artnest-studio-illustration-style-faridabad.jpg', alt: 'Illustration style — minimal line-art studio scenes at low opacity on brand colours', type: 'process', section: 'identity' },
      { src: '/projects/artnest-studio/artnest-studio-social-media-posts-faridabad.jpg', alt: 'Social media posts — brand communication, children\'s and adult announcements, and imagery', type: 'process', section: 'digital' },
      { src: '/projects/artnest-studio/artnest-studio-instagram-profile-faridabad.jpg', alt: 'Instagram profile on a phone, flanked by two workshop posts', type: 'process', section: 'digital' },
      { src: '/projects/artnest-studio/artnest-studio-business-cards-faridabad.jpg', alt: 'Business cards for the creative hosts, with mascot fronts and contact backs', type: 'process', section: 'digital' },
      { src: '/projects/artnest-studio/artnest-studio-mascot-t-shirts-faridabad.jpg', alt: 'Merchandise — host, child and adult wearing ArtNest mascot T-shirts', type: 'process', section: 'digital' },
      { src: '/projects/artnest-studio/artnest-studio-stationery-and-washroom-sign-faridabad.jpg', alt: 'In context — notebook and stationery, mascot washroom sign and posters on a wall', type: 'process', section: 'spatial' },
      { src: '/projects/artnest-studio/artnest-studio-tote-bags-faridabad.jpg', alt: 'Tote bags in off-white, lime and green, each with a mascot pose', type: 'process', section: 'digital' },
    ],
    featured: true,
  },
  {
    slug: 'mall-of-expressway',
    number: '03',
    title: 'Mall of Expressway',
    category: 'Wayfinding · Signage',
    tagline: 'Signage and wayfinding for a retail mall with studio apartments',
    seoService: 'Mall Signage & Wayfinding',
    seoDescription: 'Signage and wayfinding for Mall of Expressway, Greater Noida: halo-lit letters, pylons, parking gantries and floor graphics for a mall and apartments.',
    services: ['wayfinding-signage', 'spatial-branding'],
    sector: 'Retail and residential',
    sectors: ['malls-mixed-use'],
    focal: '50% 55%',
    location: 'Greater Noida',
    year: '2026',
    status: 'built',
    hero: {
      src: '/projects/mall-of-expressway/mall-of-expressway-mall-building-render-greater-noida.jpg',
      alt: 'Render of the Mall of Expressway building with domed towers and street frontage, Greater Noida',
      type: 'hero',
      position: '50% 50%',
    },
    images: [
      { src: '/projects/mall-of-expressway/mall-of-expressway-brass-floor-number-stairwell-greater-noida.jpg', alt: 'Mall of Expressway signage and wayfinding — brass 02 floor graphic in a stairwell', type: 'process', section: 'overview' },
      { src: '/projects/mall-of-expressway/mall-of-expressway-mall-signage-system-introduction-greater-noida.jpg', alt: 'Introduction — one signage system for a retail mall with studio apartments', type: 'process', section: 'overview' },
      { src: '/projects/mall-of-expressway/mall-of-expressway-pictograms-and-arrows-greater-noida.jpg', alt: 'Iconography and arrows — pictograms and arrows drawn on a grid', type: 'process', section: 'identity' },
      { src: '/projects/mall-of-expressway/mall-of-expressway-signage-typography-and-colour-greater-noida.jpg', alt: 'Typography and colour — Montserrat Regular, brass, matt grey and fire red', type: 'process', section: 'identity' },
      { src: '/projects/mall-of-expressway/mall-of-expressway-halo-lit-building-letters-greater-noida.jpg', alt: 'Building identification — halo-lit brass letters and rooftop channel letters', type: 'process', section: 'spatial' },
      { src: '/projects/mall-of-expressway/mall-of-expressway-entrance-directional-pylons-greater-noida.jpg', alt: 'Entrance and directional pylons — matt grey aluminium with halo-lit brass graphics', type: 'process', section: 'spatial' },
      { src: '/projects/mall-of-expressway/mall-of-expressway-drop-off-parking-entrance-signs-greater-noida.jpg', alt: 'Drop-off and parking entrance signs beside a car for scale', type: 'process', section: 'spatial' },
      { src: '/projects/mall-of-expressway/mall-of-expressway-parking-gantry-ceiling-sign-greater-noida.jpg', alt: 'Parking gantry with clearance bar, and an internally lit ceiling sign', type: 'process', section: 'spatial' },
      { src: '/projects/mall-of-expressway/mall-of-expressway-wall-graphics-floor-numbers-greater-noida.jpg', alt: 'Large-scale wall graphics — exit, lift lobby and 1500 mm floor numbers', type: 'process', section: 'spatial' },
      { src: '/projects/mall-of-expressway/mall-of-expressway-room-signs-with-braille-greater-noida.jpg', alt: 'Room identification — amenity, back-of-house and apartment signs with braille', type: 'process', section: 'spatial' },
      { src: '/projects/mall-of-expressway/mall-of-expressway-floor-stair-lift-signs-greater-noida.jpg', alt: 'Floors, stairs and lifts — floor, stair and service lift signs', type: 'process', section: 'spatial' },
      { src: '/projects/mall-of-expressway/mall-of-expressway-directional-signs-greater-noida.jpg', alt: 'Directional signs — amenity, apartment, ceiling and wall directionals', type: 'process', section: 'overview' },
      { src: '/projects/mall-of-expressway/mall-of-expressway-lift-directory-fire-signs-greater-noida.jpg', alt: 'Lift directory and fire equipment signs', type: 'process', section: 'spatial' },
    ],
    featured: true,
  },
  {
    slug: 'kaamya-greens',
    number: '04',
    title: 'Kaamya Greens',
    category: 'Wayfinding · Signage',
    tagline: 'Signage and wayfinding for a mixed-use residential development',
    seoService: 'Residential Signage',
    seoDescription: 'Signage and wayfinding for Kaamya Greens, Greater Noida: lit tower pylons, brass building letters, parking and braille signs for a residential development.',
    services: ['wayfinding-signage', 'spatial-branding'],
    sector: 'Residential',
    sectors: ['real-estate'],
    focal: '50% 50%',
    location: 'Greater Noida',
    year: '2026',
    status: 'built',
    hero: {
      src: '/projects/kaamya-greens/kaamya-greens-residential-towers-aerial-greater-noida.jpg',
      alt: 'Aerial render of the Kaamya Greens towers and clubhouse, Greater Noida',
      type: 'hero',
    },
    images: [
      { src: '/projects/kaamya-greens/kaamya-greens-tower-pylon-car-park-entrance-greater-noida.jpg', alt: 'Kaamya Greens signage and wayfinding — T1 Diamond tower pylon beside a car park entrance', type: 'process', section: 'overview' },
      { src: '/projects/kaamya-greens/kaamya-greens-township-signage-system-introduction-greater-noida.jpg', alt: 'Introduction — one signage system for a mixed-use residential development in Greater Noida', type: 'process', section: 'overview' },
      { src: '/projects/kaamya-greens/kaamya-greens-pictograms-and-arrows-greater-noida.jpg', alt: 'Iconography and arrows — pictograms and arrows drawn on a grid', type: 'process', section: 'identity' },
      { src: '/projects/kaamya-greens/kaamya-greens-signage-typography-greater-noida.jpg', alt: 'Typography — Lato Regular and Satista, sized for viewing distance', type: 'process', section: 'identity' },
      { src: '/projects/kaamya-greens/kaamya-greens-sign-location-plan-greater-noida.jpg', alt: 'Sign layout for an apartment block — every sign placed on the plan and coded by family', type: 'process', section: 'spatial' },
      { src: '/projects/kaamya-greens/kaamya-greens-brass-building-letters-greater-noida.jpg', alt: 'Sapphire building identification — brass letters with a halo, and a photo mockup', type: 'process', section: 'spatial' },
      { src: '/projects/kaamya-greens/kaamya-greens-lit-tower-pylon-day-night-greater-noida.jpg', alt: 'Tower pylon — matt grey body with brass panel and lit text, by day and night', type: 'process', section: 'spatial' },
      { src: '/projects/kaamya-greens/kaamya-greens-exterior-directional-pylons-greater-noida.jpg', alt: 'Exterior directional family — area identification, vehicular and pedestrian pylons', type: 'process', section: 'spatial' },
      { src: '/projects/kaamya-greens/kaamya-greens-parking-entrance-sign-greater-noida.jpg', alt: 'Parking entrance sign — suspended brass panel with NO EXIT reverse and clearance bar', type: 'process', section: 'spatial' },
      { src: '/projects/kaamya-greens/kaamya-greens-interior-signs-with-braille-greater-noida.jpg', alt: 'Interior identification and direction — brass on matt grey with braille', type: 'process', section: 'spatial' },
      { src: '/projects/kaamya-greens/kaamya-greens-safety-and-back-of-house-signs-greater-noida.jpg', alt: 'Back-of-house and safety signs — room, warning and fire equipment', type: 'process', section: 'spatial' },
      { src: '/projects/kaamya-greens/kaamya-greens-brass-edge-panel-finish-greater-noida.jpg', alt: 'Finish exploration — dark panel with brass edge', type: 'process', section: 'spatial' },
      { src: '/projects/kaamya-greens/kaamya-greens-rust-texture-panel-finish-greater-noida.jpg', alt: 'Finish exploration — rust-textured panel', type: 'process', section: 'spatial' },
    ],
    featured: false,
  },
  {
    slug: 'bollywood-kabab',
    number: '05',
    title: 'Bollywood Kabab',
    category: 'Brand Identity · Signage',
    tagline: 'Cinema-inspired brand identity and facade signage for a kebab restaurant',
    seoService: 'Restaurant Facade Signage',
    seoDescription: 'Cinema-inspired brand identity and facade signage for Bollywood Kabab, Greater Noida: Art Deco wordmark, channel letters, menus and table tents.',
    services: ['brand-identity', 'spatial-branding', 'digital-collateral'],
    sector: 'Food and beverage',
    sectors: ['restaurants-cafes'],
    focal: '60% 40%',
    location: 'Greater Noida',
    client: 'Bollywood Kabab',
    status: 'built',
    hero: {
      src: '/projects/bollywood-kabab/bollywood-kabab-restaurant-facade-signage-dusk-greater-noida.jpg',
      alt: 'Bollywood Kabab facade signage at dusk, Greater Noida: glass frontage with black film-reel skewer letters above the entrance',
      type: 'hero',
    },
    images: [
      { src: '/projects/bollywood-kabab/bollywood-kabab-brand-overview-greater-noida.jpg', alt: 'Brand overview — a cinema-inspired kebab restaurant, its audience and the Nostalgic Foodie persona', type: 'process', section: 'overview' },
      { src: '/projects/bollywood-kabab/bollywood-kabab-cinema-design-direction-greater-noida.jpg', alt: 'Selected direction — cinema as a visual language, chosen from three concepts', type: 'process', section: 'overview' },
      { src: '/projects/bollywood-kabab/bollywood-kabab-art-deco-wordmark-greater-noida.jpg', alt: 'Wordmark — Art Deco cinema letterforms with seekh-skewer swashes, stacked and single-line lockups', type: 'process', section: 'identity' },
      { src: '/projects/bollywood-kabab/bollywood-kabab-wordmark-applications-greater-noida.jpg', alt: 'Wordmark on black, red and blush, with a kebab skewer photo, an embossed card and the neon storefront', type: 'process', section: 'identity' },
      { src: '/projects/bollywood-kabab/bollywood-kabab-facade-signage-greater-noida.jpg', alt: 'Facade — illuminated letters across a black louvred frontage', type: 'process', section: 'spatial' },
      { src: '/projects/bollywood-kabab/bollywood-kabab-channel-letter-fabrication-drawing-greater-noida.jpg', alt: 'Letter fabrication — exploded channel letter with acrylic face, aluminium channel, LED modules and mounting', type: 'process', section: 'spatial' },
      { src: '/projects/bollywood-kabab/bollywood-kabab-drinks-menu-greater-noida.jpg', alt: 'Drinks menu — black cover and red mocktails panel', type: 'process', section: 'digital' },
      { src: '/projects/bollywood-kabab/bollywood-kabab-menu-sections-greater-noida.jpg', alt: 'Menu sections — mocktails, smoothies, shakes, cold coffee, iced tea and beverages', type: 'process', section: 'digital' },
      { src: '/projects/bollywood-kabab/bollywood-kabab-table-tent-greater-noida.jpg', alt: 'Table tent — Today\'s Special tent card draft and TC 001 dieline', type: 'process', section: 'digital' },
      { src: '/projects/bollywood-kabab/bollywood-kabab-menu-covers-greater-noida.jpg', alt: 'Drinks menu front and back covers on black', type: 'process', section: 'digital' },
    ],
    featured: false,
  },
  {
    slug: 'chopra-soda',
    number: '06',
    title: 'Chopra\'s Lemon Soda',
    category: 'Brand Identity · Collaterals',
    tagline: 'Brand collaterals and menu for a soda bar',
    seoService: 'Soda Bar Branding',
    seoDescription: "Brand collaterals for Chopra's Lemon Soda, a soda bar in Zira, Punjab: lemon badge, menu and menu screen, cups, takeaway packaging and staff uniforms.",
    services: ['brand-identity', 'digital-collateral'],
    sector: 'Food and beverage',
    sectors: ['restaurants-cafes'],
    focal: '50% 50%',
    location: 'Zira, Punjab',
    year: '2026',
    client: 'Chopra\'s Lemon Soda',
    status: 'built',
    hero: {
      src: '/projects/chopras-lemon-soda/chopras-lemon-soda-soda-bar-branding-zira-punjab.jpg',
      alt: 'Clear takeaway cup of lemon soda printed with the Chopra\'s badge, on a yellow backdrop',
      type: 'hero',
    },
    images: [
      { src: '/projects/chopras-lemon-soda/chopras-lemon-soda-storefront-overview-zira-punjab.jpg', alt: 'Overview — a soda bar on Ferozepur Road, Zira, with the real storefront', type: 'process', section: 'overview' },
      { src: '/projects/chopras-lemon-soda/chopras-lemon-soda-lemon-badge-logo-zira-punjab.jpg', alt: 'The lemon badge — full-colour primary badge and the one-colour print on a cup', type: 'process', section: 'identity' },
      { src: '/projects/chopras-lemon-soda/chopras-lemon-soda-colour-and-graphics-zira-punjab.jpg', alt: 'Colour and graphic language — lemon, mustard, charcoal and white, from the menu', type: 'process', section: 'identity' },
      { src: '/projects/chopras-lemon-soda/chopras-lemon-soda-takeaway-packaging-zira-punjab.jpg', alt: 'Takeaway — yellow carry bag and kraft boxes sealed with badge stickers', type: 'process', section: 'digital' },
      { src: '/projects/chopras-lemon-soda/chopras-lemon-soda-food-service-packaging-zira-punjab.jpg', alt: 'Food service — burger box, fries carton, napkins and coasters', type: 'process', section: 'digital' },
      { src: '/projects/chopras-lemon-soda/chopras-lemon-soda-hot-cups-business-card-zira-punjab.jpg', alt: 'Hot cups for tea and coffee, and the lemon and charcoal business card', type: 'process', section: 'digital' },
      { src: '/projects/chopras-lemon-soda/chopras-lemon-soda-staff-uniform-zira-punjab.jpg', alt: 'Staff uniform — lemon tee, charcoal apron and cap with the badge', type: 'process', section: 'digital' },
      { src: '/projects/chopras-lemon-soda/chopras-lemon-soda-six-panel-menu-zira-punjab.jpg', alt: 'The six-panel menu — refreshments, savoury bites and sweet treats', type: 'process', section: 'digital' },
      { src: '/projects/chopras-lemon-soda/chopras-lemon-soda-menu-screen-zira-punjab.jpg', alt: 'The menu on the wide screen above the counter', type: 'process', section: 'spatial' },
      { src: '/projects/chopras-lemon-soda/chopras-lemon-soda-cafe-interior-zira-punjab.jpg', alt: 'In store — the café interior in Zira with the menu screen and yellow brick wall', type: 'process', section: 'spatial' },
    ],
    featured: false,
  },
  {
    slug: 'delhigrapher',
    number: '07',
    title: 'Delhigrapher',
    category: 'Brand Identity',
    tagline: 'Brand identity for a wedding photography practice',
    seoService: 'Brand Identity',
    seoDescription: 'Handwritten brand identity for Delhigrapher, a wedding photography practice in New Delhi: wordmark, seals, visiting cards, proposal, stickers and website.',
    services: ['brand-identity', 'digital-collateral'],
    sector: 'Wedding photography',
    sectors: ['lifestyle-brands'],
    focal: '40% 40%',
    location: 'New Delhi',
    year: '2026',
    client: 'Delhigrapher',
    status: 'built',
    hero: {
      src: '/projects/delhigrapher/delhigrapher-brand-identity-cover-new-delhi.jpg',
      alt: 'Delhigrapher brand overview — black and white wedding photograph beside the handwritten Delhigrapher wordmark',
      type: 'hero',
    },
    images: [
      { src: '/projects/delhigrapher/delhigrapher-brand-about-new-delhi.jpg', alt: 'About Delhigrapher — a wedding practice rooted in observation', type: 'process', section: 'overview' },
      { src: '/projects/delhigrapher/delhigrapher-handwritten-wordmark-new-delhi.jpg', alt: 'Brand assets — handwritten wordmark and safe space construction', type: 'process', section: 'identity' },
      { src: '/projects/delhigrapher/delhigrapher-typography-and-colour-new-delhi.jpg', alt: 'Typography (Human Sans weights) and colours: black and white primaries with muted red, ochre yellow and soft blue', type: 'process', section: 'identity' },
      { src: '/projects/delhigrapher/delhigrapher-photo-watermark-new-delhi.jpg', alt: 'Watermark — outline and solid wordmark variants placed on photographs', type: 'process', section: 'digital' },
      { src: '/projects/delhigrapher/delhigrapher-monogram-seals-new-delhi.jpg', alt: 'Seal and stickers — D monogram seals in the brand colours', type: 'process', section: 'digital' },
      { src: '/projects/delhigrapher/delhigrapher-visiting-card-new-delhi.jpg', alt: 'Visiting card — black front with white wordmark, textured back with contact details', type: 'process', section: 'digital' },
      { src: '/projects/delhigrapher/delhigrapher-digital-proposal-new-delhi.jpg', alt: 'Proposal — digital proposal with cover, event details, deliverables and payment terms', type: 'process', section: 'digital' },
      { src: '/projects/delhigrapher/delhigrapher-instagram-profile-new-delhi.jpg', alt: 'Social media — Instagram profile with D mark avatar, highlights and post grid', type: 'process', section: 'digital' },
      { src: '/projects/delhigrapher/delhigrapher-wedding-event-stickers-new-delhi.jpg', alt: 'Stickers — event illustration stickers for Haldi, cocktail party and wedding day', type: 'process', section: 'digital' },
      { src: '/projects/delhigrapher/delhigrapher-website-home-page-new-delhi.jpg', alt: 'Website — home page with black and white hero photograph', type: 'process', section: 'digital' },
    ],
    featured: false,
  },
  {
    slug: 'swetafilms',
    number: '08',
    title: 'Sweta Films',
    category: 'Brand Identity',
    tagline: 'Brand identity for a photography and visual storytelling practice',
    seoService: 'Brand Identity',
    seoDescription: 'Bold red brand identity for Sweta Films, a photography and visual storytelling practice in Dubai: diagonal wordmark, colours, cards, website and posters.',
    services: ['brand-identity', 'digital-collateral'],
    sector: 'Photography and film',
    sectors: ['lifestyle-brands'],
    focal: '50% 45%',
    location: 'Dubai',
    client: 'Sweta Films',
    status: 'built',
    hero: {
      src: '/projects/sweta-films/sweta-films-brand-identity-cover-dubai.jpg',
      alt: 'Sweta Films wordmark in a red block over a black and white studio shot of a model under a spotlight',
      type: 'hero',
    },
    images: [
      { src: '/projects/sweta-films/sweta-films-brand-overview-dubai.jpg', alt: 'Brand overview — a photography, fashion and commercial visual storytelling practice in Dubai', type: 'process', section: 'overview' },
      { src: '/projects/sweta-films/sweta-films-wordmark-construction-dubai.jpg', alt: 'Wordmark construction — condensed letters in two blocks split by a rising diagonal, on a grid', type: 'process', section: 'identity' },
      { src: '/projects/sweta-films/sweta-films-typography-dubai.jpg', alt: 'Typography — FRANK for display and Helvetica for text', type: 'process', section: 'identity' },
      { src: '/projects/sweta-films/sweta-films-colour-palette-dubai.jpg', alt: 'Colour palette — red DA3832, light grey E6E6E6 and black 101010', type: 'process', section: 'identity' },
      { src: '/projects/sweta-films/sweta-films-business-cards-dubai.jpg', alt: 'Business cards — red front with contact details, black back with the red wordmark', type: 'process', section: 'digital' },
      { src: '/projects/sweta-films/sweta-films-website-dubai.jpg', alt: 'Website index page on a laptop — red diagonal header and project cards', type: 'process', section: 'digital' },
      { src: '/projects/sweta-films/sweta-films-poster-dubai.jpg', alt: 'Frame the Unexpected poster on the windscreen of a red car', type: 'process', section: 'digital' },
    ],
    featured: false,
  },
  {
    slug: 'central-square',
    number: '09',
    title: 'Central Square',
    category: 'Wayfinding · Signage',
    tagline: 'Signage and wayfinding for a three-plaza commercial complex',
    seoService: 'Commercial Complex Signage',
    seoDescription: 'Cube-based signage and wayfinding for Central Square, a three-plaza commercial complex in North Delhi: facade letters, plaza colours, pylons and parking.',
    services: ['wayfinding-signage', 'spatial-branding'],
    sector: 'Commercial real estate',
    sectors: ['malls-mixed-use'],
    focal: '60% 55%',
    location: 'North Delhi',
    status: 'in-progress',
    hero: {
      src: '/projects/central-square/central-square-commercial-complex-aerial-north-delhi.jpg',
      alt: 'Aerial view of Central Square, a long white commercial complex beside the railway lines in North Delhi',
      type: 'hero',
    },
    images: [
      { src: '/projects/central-square/central-square-signage-design-concept-north-delhi.jpg', alt: 'Design concept — a square plus space equals a cube, the language of the signage system', type: 'process', section: 'overview' },
      { src: '/projects/central-square/central-square-pattern-strategy-north-delhi.jpg', alt: 'Pattern strategy — triangular cut-outs from the wordmark repeated on a modular grid', type: 'process', section: 'identity' },
      { src: '/projects/central-square/central-square-plaza-colour-palette-north-delhi.jpg', alt: 'Colour palette — one colour per plaza drawn from the building, each with a complementary partner', type: 'process', section: 'identity' },
      { src: '/projects/central-square/central-square-parking-level-colours-north-delhi.jpg', alt: 'Parking colour strategy — a colour for each basement level across signs and markers', type: 'process', section: 'spatial' },
      { src: '/projects/central-square/central-square-signage-typography-north-delhi.jpg', alt: 'Typography — Noto Sans primary and Hiragino Kaku Gothic ProN secondary', type: 'process', section: 'identity' },
      { src: '/projects/central-square/central-square-arrows-and-icons-north-delhi.jpg', alt: 'Arrows and icons — a master arrow in 45-degree steps and a matching icon family', type: 'process', section: 'identity' },
      { src: '/projects/central-square/central-square-information-hierarchy-north-delhi.jpg', alt: 'Information hierarchy — from city to plaza to tenants, parking and back of house', type: 'process', section: 'spatial' },
      { src: '/projects/central-square/central-square-vehicle-user-journey-north-delhi.jpg', alt: 'User journey — vehicle entries, drop-offs and parking routes across plazas P1, P2 and P3', type: 'process', section: 'spatial' },
      { src: '/projects/central-square/central-square-city-level-sightlines-north-delhi.jpg', alt: 'City-level identification — sightlines from Rani Jhansi Flyover, Gaushala Road and Pratap Nagar Metro', type: 'process', section: 'spatial' },
      { src: '/projects/central-square/central-square-facade-sign-locations-north-delhi.jpg', alt: 'Facade sign locations on the south and west faces', type: 'process', section: 'spatial' },
      { src: '/projects/central-square/central-square-plaza-identifier-letters-north-delhi.jpg', alt: 'Plaza identifiers — P1 and P2 channel letters mocked up on the facade', type: 'process', section: 'spatial' },
      { src: '/projects/central-square/central-square-facade-channel-letter-sign-north-delhi.jpg', alt: 'Central Square facade sign — 12.35 m channel letters with exploded view', type: 'process', section: 'spatial' },
      { src: '/projects/central-square/central-square-site-entry-gate-map-north-delhi.jpg', alt: 'Site entry sign — gate map panel mocked up beside the entrance gate', type: 'process', section: 'spatial' },
      { src: '/projects/central-square/central-square-primary-direction-pylon-north-delhi.jpg', alt: 'Primary direction pylon — 12-foot pylons in teal and in each plaza colour', type: 'process', section: 'spatial' },
      { src: '/projects/central-square/central-square-secondary-direction-pylon-north-delhi.jpg', alt: 'Secondary direction pylon — 6-foot pylon for decision points inside the site', type: 'process', section: 'spatial' },
      { src: '/projects/central-square/central-square-internal-floor-signs-north-delhi.jpg', alt: 'Internal signs, work in progress — floor directories, lift lobby plates and floor numbers', type: 'process', section: 'spatial' },
    ],
    featured: false,
  },
  {
    slug: 'intiva',
    number: '10',
    title: 'Intiva',
    category: 'Brand Identity · Packaging',
    tagline: 'Brand identity and packaging for a foaming intimate wash',
    seoService: 'Brand Identity & Packaging',
    seoDescription: 'Brand identity and packaging for Intiva, a foaming intimate wash: serif wordmark, colour palette, bottle label artwork, carton dieline and product imagery.',
    services: ['brand-identity', 'digital-collateral'],
    sector: 'Personal care',
    sectors: ['lifestyle-brands'],
    focal: '50% 50%',
    client: 'Intiva',
    status: 'built',
    hero: {
      src: '/projects/intiva/intiva-packaging-cover.jpg',
      alt: 'Intiva foaming intimate wash bottle surrounded by witch hazel, tea tree blossom, aloe vera and water droplets',
      type: 'hero',
    },
    images: [
      { src: '/projects/intiva/intiva-brand-wordmark.jpg', alt: 'Intiva wordmark in black serif on sand', type: 'process', section: 'identity' },
      { src: '/projects/intiva/intiva-wordmark-construction.jpg', alt: 'Wordmark construction — outlines and anchor points between cap-height and baseline guides', type: 'process', section: 'identity' },
      { src: '/projects/intiva/intiva-colour-palette.jpg', alt: 'Colour palette — off-white F9F9F4, sand EFDFD0, blue 22408B and black 121211', type: 'process', section: 'identity' },
      { src: '/projects/intiva/intiva-bottle-label-artwork.jpg', alt: 'Bottle label artwork — Foaming Intimate Wash for men and women, with its four ingredients', type: 'process', section: 'digital' },
      { src: '/projects/intiva/intiva-carton-dieline.jpg', alt: 'Carton dieline with the vertical Intiva front panel and the folded box outline', type: 'process', section: 'digital' },
      { src: '/projects/intiva/intiva-foaming-wash-bottle.jpg', alt: 'Hand holding the Intiva foaming wash bottle among mugwort leaves and oil bubbles', type: 'process', section: 'digital' },
      { src: '/projects/intiva/intiva-carton-packaging.jpg', alt: 'Hand holding the Intiva carton among mugwort leaves and oil bubbles', type: 'process', section: 'digital' },
      { src: '/projects/intiva/intiva-foam-in-palm.jpg', alt: 'Foam pumped from the Intiva bottle into an open palm', type: 'process', section: 'digital' },
    ],
    featured: false,
  },
]

/** "Mall of Expressway, Greater Noida: " — prefixed to alt text that doesn't already name the project,
 *  so every image says which place it shows. */
function withPlaceAlts(p: Project): Project {
  const place = [p.title, p.location].filter(filled).join(', ')
  const alt = (img: ProjectImage) => (img.alt.includes(p.title) ? img : { ...img, alt: `${place}: ${img.alt}` })
  return { ...p, hero: alt(p.hero), images: p.images.map(alt) }
}

export const PROJECTS: Project[] = STORIES.map(withPlaceAlts)

/** "Bollywood Kabab: Restaurant Facade Signage, Greater Noida", plus the brand when it fits in 60 characters */
export const projectTitle = (p: Project) => [`${p.title}: ${p.seoService}`, p.location].filter(filled).join(', ')

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}

export function getAdjacentProjects(slug: string): { prev: Project | null; next: Project | null } {
  const list = orderedProjects()
  const idx = list.findIndex((p) => p.slug === slug)
  if (idx === -1) return { prev: null, next: null }
  return {
    prev: list[(idx - 1 + list.length) % list.length],
    next: list[(idx + 1) % list.length],
  }
}

const STATUS_ORDER: Record<ProjectStatus, number> = { built: 0, 'in-progress': 1, concept: 2 }

/** Built and delivered work first, then work in progress, then concepts. */
export function orderedProjects(list: Project[] = PROJECTS): Project[] {
  return [...list].sort(
    (a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status] || a.number.localeCompare(b.number),
  )
}


export type ServiceFilter = ServiceSlug | 'all'
export type SectorFilter = SectorSlug | 'all'

/** Shared by the hero carousel and /work, so both always agree on what a filter shows. */
export const matchesFilters = (p: Project, service: ServiceFilter, sector: SectorFilter) =>
  (service === 'all' || p.services.includes(service)) && (sector === 'all' || p.sectors.includes(sector))

/** /work link for a filter pair; "all" leaves its parameter out. */
export function workHref(service: ServiceFilter, sector: SectorFilter) {
  const q = new URLSearchParams()
  if (service !== 'all') q.set('service', service)
  if (sector !== 'all') q.set('sector', sector)
  const s = q.toString()
  return s ? `/work?${s}` : '/work'
}

/** The service and sector the homepage chip names while this project is on screen. */
export const primaryServiceOf = (p: Project): ServiceSlug => p.primaryService ?? p.services[0]
export const primarySectorOf = (p: Project): SectorSlug => p.sectors[0]
