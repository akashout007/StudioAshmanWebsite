import { h2, h3, ol, p, ul } from '@/lib/content'
import type { Landing } from './types'

// Sector pages. Project facts come only from data/projects.ts; keep statuses honest
// (Regency Kanpur Hospital is a concept, Central Square is in progress).

const KAYAKALP =
  'https://vikaspedia.in/health/sanitation-and-hygiene/swachhta_abhiyaan_guidelines/hospital-facility-appearance'

const hospitals: Landing = {
  path: '/sectors/hospitals',
  sector: 'hospitals',
  label: 'Hospitals',
  title: 'Hospital Signage & Wayfinding Design | Ashman Studio',
  description:
    'Hospital signage design in India: bilingual Hindi and English wayfinding that helps patients and attendants find OPD, Emergency and wards without asking.',
  h1: '*Hospital signage* design in India that patients can follow',
  lede:
    'We plan hospital wayfinding and design bilingual signage for campuses, new blocks and refurbishments, so patients and attendants reach the right door without stopping to ask.',
  body: [
    h2('Who this is for'),
    p(
      'This page is for hospital owners, administrators, project heads and architects who are planning a new hospital, a new block or a refresh of an existing campus. If people keep stopping at reception to ask the way, the answer is rarely more sign boards. It is a clearer plan behind them.',
    ),
    p(
      'Hospital visitors are seldom relaxed. A patient may be in pain, an attendant may be carrying files and medicines, and many are on the campus for the first time. Many are more at ease in Hindi or a regional language than in English. Your signage has to work for all of them: at the gate, in the corridor and at the lift.',
    ),

    h2('The problems we solve'),
    ul([
      'Visitors who cannot tell which gate leads to Emergency and which to the OPD.',
      'Signs added one department at a time, each in a different style, until nobody reads any of them.',
      'English-only boards, or Hindi squeezed in later as an afterthought.',
      'Directions that stop halfway down a corridor, so people are lost again at the next turn.',
      'No clear route back to parking, the pharmacy or the exit after a consultation.',
    ]),
    p(
      'Good hospital wayfinding answers five questions for every visitor: where am I, where is the place I need, which way do I go, am I still going the right way, and have I arrived (and how do I get back out)? Our article on [what wayfinding is and how it works](/journal/what-is-wayfinding) explains each of these in more detail.',
    ),

    h2('Bilingual hospital signage'),
    p(
      `The Government of India's [Kayakalp guidance on hospital appearance](${KAYAKALP}) says hospital signage should be at least bilingual: English plus Hindi or the local language. We plan both scripts from the start, choosing typefaces that sit well together, so neither language looks like an afterthought.`,
    ),
    p(
      'Pictograms carry the message for visitors who may not read either script. We work with your administration and quality teams so the signage supports the requirements they are working towards.',
    ),

    h2('What is included'),
    ul([
      'A site audit of the campus, from the approach road and gates to the wards and back out',
      'Naming and numbering for blocks, floors, departments and rooms',
      'A wayfinding plan marking every decision point and the sign that serves it',
      'A sign family: vehicular and gate signs, drop-off, facade and building signs, hanging signs, corridor directionals, and floor and room identification',
      'Colour coding for the main zones, with typography for English and Hindi',
      'Drawings and specifications for fabrication, then supervision of fabrication and installation with fabricators',
    ]),
    p(
      'This is our [wayfinding and signage design service](/services/wayfinding-signage), shaped for healthcare. If the hospital also needs a new name, logo or visual system, our [brand identity service](/services/brand-identity) builds it from scratch, and [spatial branding](/services/spatial-branding) carries it onto the facade and into the reception.',
    ),

    h2('How the process works'),
    p(
      'Every hospital project follows [how we work](/studio#how-we-work), in four stages.',
    ),
    ol([
      'Discover: a site audit, walking the routes patients actually take, and a workshop with your team.',
      'Story & Identity: names, colour, type and the visual language of the signs.',
      'Design the system: every sign type drawn, then placed on your plans.',
      'Build: drawings and specifications for fabrication, and supervision of fabrication and installation with your fabricators.',
    ]),
    p(
      'We do not fabricate signs ourselves. We stay involved through installation so that what goes up on the wall matches what was designed.',
    ),

    h2('A hospital wayfinding concept: Regency Kanpur Hospital'),
    p(
      'Our [Regency Kanpur Hospital wayfinding concept](/work/regency-hospital) is a concept, not a built scheme. It sets out a bilingual approach for a hospital campus, with a gate, drop-off and corridor sign family.',
    ),
    p(
      'Each core of the hospital (OPD, IPD, Emergency and Diagnosis) has its own colour pair. The typography pairs Open Sans for English with Mukta for Hindi, and the corridor directionals end with the floor number, so a visitor always knows which level they are heading to.',
    ),

    h2('What we need from you'),
    ul([
      'Site plan and floor plans, ideally as CAD files',
      'The list of departments, and any changes you are planning',
      'Photos of the current signage, if the hospital is already running',
      'Contacts in administration, quality, and facilities or maintenance',
      'Your architect or interior designer, if they are still on the project',
      'Any brand guidelines you already have',
    ]),
    p(
      'Send these through our [contact page](/contact) and tell us what stage the project is at. If your hospital is in the capital region, see how we work [across Delhi NCR](/delhi-ncr), and find answers to common questions on our [FAQ page](/faq).',
    ),
  ],
  faqs: [
    'hospitals',
    'bilingual',
    'fabrication',
    'architects',
    {
      q: 'Is the Regency Kanpur Hospital project built?',
      a: 'No. Regency Kanpur Hospital is a concept: a bilingual wayfinding concept with a gate, drop-off and corridor sign family for a hospital campus in Kanpur.',
    },
  ],
  projects: ['regency-hospital', 'mall-of-expressway'],
  articles: ['what-is-wayfinding'],
}

const realEstate: Landing = {
  path: '/sectors/real-estate',
  sector: 'real-estate',
  label: 'Real estate',
  title: 'Township & Society Signage Design | Ashman Studio',
  description:
    'Township and society signage for real estate projects in Greater Noida and Delhi NCR: tower pylons, building letters, parking and wayfinding as one system.',
  h1: 'Township and society signage, *planned as one system*',
  lede:
    'From the main gate to the flat door, we design signage and wayfinding for residential and mixed-use developments, so residents, guests and delivery riders find the right tower.',
  body: [
    h2('Who this is for'),
    p(
      'This page is for developers, project and marketing teams, and architects working on group housing, townships and mixed-use residential projects. It is also for facility teams in existing societies whose signs have grown piecemeal over the years.',
    ),
    p(
      'Whether you are planning real estate project branding in Greater Noida or anywhere else in the region, the signage is one of the first things a visitor sees on a site visit and one of the things residents live with every day. It deserves a plan, not a last-minute order of sign boards.',
    ),

    h2('The problems we solve'),
    ul([
      'Towers that look the same, so guests and cabs circle the campus looking for the right one.',
      'Tower names in the brochure that do not match the names on site.',
      'Basement parking where people forget which level they left the car on.',
      'Signs from different vendors in different styles, added as each phase opens.',
      'No clear route from the gate to the clubhouse, amenities or visitor parking.',
    ]),
    p(
      'Underneath all of these is the same gap: nobody planned how people move through the site. Our article on [what wayfinding is](/journal/what-is-wayfinding) sets out the questions every visitor is quietly asking, and good society signage answers each one at the right spot.',
    ),

    h2('Signage as part of the project brand'),
    p(
      'The entrance, the tower identification and the building letters are part of how a project presents itself. We can design them from your existing identity, or build the identity with you through our [brand identity service](/services/brand-identity). Our [spatial branding](/services/spatial-branding) work then carries that identity into the gate, the lobbies and the clubhouse.',
    ),

    h2('What is included'),
    ul([
      'Naming and numbering for towers, blocks, floors and flats',
      'Gate and entrance signage, and building identification letters',
      'Tower pylons, plus vehicular and pedestrian directionals',
      'Parking entrance, level and clearance signs',
      'Lift lobby, floor and flat numbering, with braille where needed',
      'Amenity, clubhouse, back-of-house and safety signs',
      'A sign location plan with every sign placed and coded by family',
      'Drawings and specifications for fabrication, then supervision of fabrication and installation',
    ]),
    p(
      'You can read more about the service itself on our [wayfinding and signage design](/services/wayfinding-signage) page. If your project mixes homes with shops or offices, our page on [mall and mixed-use signage](/sectors/malls-mixed-use) covers the retail side.',
    ),

    h2('Township signage in Greater Noida: Kaamya Greens'),
    p(
      '[Kaamya Greens](/work/kaamya-greens) is a built signage and wayfinding project for a mixed-use residential development in Greater Noida. We designed one signage system for the whole site.',
    ),
    p(
      'The tower pylons have a matt grey body with a brass panel and lit text, readable by day and night. Building identification uses brass letters with a halo. An exterior directional family covers area identification, vehicular and pedestrian pylons. A suspended parking entrance sign carries a clearance bar, and interior signs pair brass on matt grey with braille. Every sign was placed on the plan and coded by family, with typography sized for viewing distance.',
    ),

    h2('How the process works'),
    p(
      'We follow [how we work](/studio#how-we-work): Discover, with a site audit and a workshop with your team; Story & Identity, where names, type and materials are settled; Design the system, where every sign type is drawn and placed on your plans; and Build, where we supervise fabrication and installation with fabricators. We prepare the drawings and specifications. We do not fabricate.',
    ),
    p(
      'It helps to bring us in while the architect is still detailing the gates, podium and basements, so signs get the right walls, power and sightlines.',
    ),

    h2('What we need from you'),
    ul([
      'Master plan, tower plans and basement plans',
      'Tower, block and amenity names, if they are already fixed',
      'Your brochure or brand guidelines',
      'The stage of construction, and which phases come later',
      'Contacts for your architect and project team',
    ]),
    p(
      'Share these through our [contact page](/contact). If your site is in the capital region, our page on [signage and branding across Delhi NCR](/delhi-ncr) explains how site visits and coordination work, and our [FAQ](/faq) answers the common questions.',
    ),
  ],
  faqs: [
    'signageVsWayfinding',
    'architects',
    'fabrication',
    'timeline',
    {
      q: 'What did you design for Kaamya Greens?',
      a: 'Signage and wayfinding for a mixed-use residential development in Greater Noida: lit tower pylons, brass building letters with a halo, exterior directional pylons, a parking entrance sign with a clearance bar, and interior signs with braille.',
    },
  ],
  projects: ['kaamya-greens', 'mall-of-expressway'],
  articles: ['what-is-wayfinding'],
}

const malls: Landing = {
  path: '/sectors/malls-mixed-use',
  sector: 'malls-mixed-use',
  label: 'Malls & mixed-use',
  title: 'Mall Signage & Wayfinding Design | Ashman Studio',
  description:
    'Mall signage design and wayfinding for malls, commercial complexes and mixed-use buildings in Delhi NCR: facade letters, pylons, parking and floor signs.',
  h1: 'Mall signage design that *keeps people moving*',
  lede:
    'We design signage and wayfinding for malls, commercial complexes and mixed-use buildings, from the letters seen from the road to the number on the lift lobby wall.',
  body: [
    h2('Who this is for'),
    p(
      'This page is for developers, leasing and facility teams, and architects working on malls, commercial complexes and buildings that mix shops with offices or apartments. It suits new buildings and existing ones whose signs no longer match how people use them.',
    ),
    p(
      'A mall or commercial complex has several audiences at once: shoppers arriving by car or on foot, tenants and their staff, delivery and service teams, and, in mixed-use buildings, residents. Mall wayfinding has to serve all of them without the signs shouting over each other.',
    ),

    h2('The problems we solve'),
    ul([
      'A building that is hard to spot or identify from the main road.',
      'Several entries and drop-offs, with no clear sign of which one to use.',
      'Basement parking where every level looks the same.',
      'Directional signs lost among shopfronts and promotions.',
      'Residents, shoppers and service staff sharing routes that were never planned for each group.',
    ]),
    p(
      'Each of these comes back to the questions in our article on [what wayfinding is](/journal/what-is-wayfinding): where am I, which way, am I still right, and how do I get back out?',
    ),

    h2('What is included'),
    ul([
      'Site and building audit, including how the building is seen from surrounding roads',
      'An information hierarchy, from the site to each plaza, floor, tenant, parking level and back of house',
      'Building identification: facade letters and rooftop signs',
      'Entrance, drop-off and directional pylons',
      'Parking gantries, clearance bars and level identification',
      'Floor, stair and lift signs, lift directories and large wall graphics',
      'Room, amenity and back-of-house signs, with braille where needed, and fire equipment signs',
      'Drawings and specifications for fabrication, then supervision of fabrication and installation',
    ]),
    p(
      'This draws on our [wayfinding and signage design service](/services/wayfinding-signage) and our [spatial branding](/services/spatial-branding) work, which carries the building\'s identity into its entrances and common areas. If the complex needs a name or identity first, we build it through our [brand identity service](/services/brand-identity).',
    ),

    h2('Mall and commercial complex signage in Delhi NCR'),
    h3('Mall of Expressway, Greater Noida'),
    p(
      '[Mall of Expressway](/work/mall-of-expressway) is a built signage and wayfinding project for a retail mall with studio apartments. One system covers both. It uses halo-lit brass building letters and rooftop channel letters, matt grey aluminium entrance and directional pylons with halo-lit brass graphics, drop-off and parking entrance signs, and a parking gantry with a clearance bar. Inside, large wall graphics mark exits, lift lobbies and floor numbers, and room signs carry braille.',
    ),
    h3('Central Square, North Delhi'),
    p(
      '[Central Square](/work/central-square) is in progress: commercial complex signage and wayfinding for a three-plaza site. The system is built on a cube, with one colour for each plaza and a colour for each basement parking level. We mapped how the building is seen from the surrounding roads and metro, and designed facade channel letters, plaza identifiers, a site entry gate map and direction pylons for the main routes and the decision points inside the site.',
    ),

    h2('How the process works'),
    p(
      'We follow [how we work](/studio#how-we-work). Discover starts with a site audit and a workshop with your team. Story & Identity settles the visual language: type, colour, arrows and icons. Then we design the system and place every sign on your plans. In Build, we prepare drawings and specifications and supervise fabrication and installation with fabricators, so the sign boards that go up match the design. We do not fabricate.',
    ),

    h2('What we need from you'),
    ul([
      'Site plan, floor plans and basement plans, ideally as CAD files',
      'Elevations of the facades you want to use for signage',
      'Tenant mix or zoning, as far as it is known',
      'Any existing brand guidelines for the building',
      'Contacts for your architect, MEP and facility teams',
    ]),
    p(
      'Send these through our [contact page](/contact). If there are restaurants or cafés among your tenants, our page on [restaurant signage design](/sectors/restaurants) covers what we do for them. For housing on the same site, see [township and society signage](/sectors/real-estate). Read how we work [across Delhi NCR](/delhi-ncr), or browse the [FAQ](/faq).',
    ),
  ],
  faqs: [
    'wayfinding',
    'signageVsWayfinding',
    'architects',
    'cost',
    {
      q: 'Is Central Square finished?',
      a: 'Not yet. Central Square, a three-plaza commercial complex in North Delhi, is in progress. Mall of Expressway in Greater Noida is built.',
    },
  ],
  projects: ['mall-of-expressway', 'central-square'],
  articles: ['what-is-wayfinding'],
}

const restaurants: Landing = {
  path: '/sectors/restaurants',
  sector: 'restaurants-cafes',
  label: 'Restaurants & cafés',
  title: 'Restaurant Signage Design in Delhi | Ashman Studio',
  description:
    'Restaurant signage design in Delhi NCR: facade signs, cafe branding, menus and packaging from one identity, so your place is spotted from the street.',
  h1: 'Restaurant signage design in Delhi, *built from your brand*',
  lede:
    'We design the identity, the facade signage and everything the guest holds, so your restaurant or café looks like one place from the street to the table.',
  body: [
    h2('Who this is for'),
    p(
      'This page is for owners opening a restaurant, café, kebab house, soda bar or quick-service outlet, and for those giving an existing place a new look. It suits you whether you already have a logo or are starting from a name.',
    ),
    p(
      'A restaurant has a few seconds to be noticed from a busy street. The facade signage does that job. Then the menu, the table, the cups and the packaging have to feel like the same place, or the brand falls apart at the counter.',
    ),

    h2('The problems we solve'),
    ul([
      'A logo that looks good on a phone but fails as lit letters on a facade.',
      'Cafe facade signage that disappears at night, or among the neighbours\' boards.',
      'Menus, packaging and signs that look like they belong to three different brands.',
      'Sign boards ordered from a vendor without drawings, so what goes up is not what was imagined.',
    ]),
    p(
      'Good restaurant signage design starts with the brand, not the board. We shape the wordmark with the facade in mind, so it can be built as illuminated letters and still read from across the road, by day and at night. The same colours, type and marks then carry onto the menu, the cups and the takeaway bag, so a guest meets one brand from the pavement to the table.',
    ),

    h2('What is included'),
    ul([
      'Restaurant branding: name support, wordmark, colour, type and brand story',
      'Facade signage: illuminated letters and frontage graphics, designed for day and night',
      'Fabrication drawings for the letters, showing face, channel, lighting and mounting',
      'Menus, menu screens and table tents',
      'Cups, takeaway packaging, business cards and staff uniforms',
      'Supervision of fabrication and installation with your sign fabricator',
    ]),
    p(
      'The identity comes from our [brand identity service](/services/brand-identity). The facade and interior graphics come from [spatial branding](/services/spatial-branding). Menus, cups and packaging come from our [digital and brand collateral](/services/digital-brand-collateral) work. If your outlet is in a mall or commercial complex, our page on [mall signage design](/sectors/malls-mixed-use) explains how tenant signs fit the wider building.',
    ),

    h2('Restaurant brand stories'),
    h3('Bollywood Kabab, Greater Noida'),
    p(
      'For [Bollywood Kabab](/work/bollywood-kabab) we built a cinema-inspired brand identity and the facade signage. Cinema was chosen as the visual language from three concepts. The Art Deco wordmark uses cinema letterforms with seekh-skewer swashes, and the facade carries illuminated letters across a black louvred frontage. We drew the channel letters in an exploded view for fabrication, and designed the drinks menu and table tents in the same language.',
    ),
    h3('Chopra\'s Lemon Soda, Zira, Punjab'),
    p(
      '[Chopra\'s Lemon Soda](/work/chopra-soda) is a soda bar in Zira, Punjab. Here the work was brand identity and collaterals rather than facade signage: a lemon badge, a six-panel menu and the menu on the screen above the counter, hot and cold cups, takeaway packaging, business cards and staff uniforms in lemon, mustard, charcoal and white.',
    ),

    h2('How the process works'),
    p(
      'We follow [how we work](/studio#how-we-work). In Discover, we visit the site and run a short brand workshop with you. In Story & Identity, we shape the brand and its look. In Design the system, the facade, menu and packaging are designed together. In Build, we prepare drawings and specifications and supervise fabrication and installation with fabricators. We do not make the signs ourselves.',
    ),
    p(
      'Facade signage is also part of how people find you, which is why it sits close to wayfinding. Our article on [what wayfinding is](/journal/what-is-wayfinding) explains the idea.',
    ),

    h2('What we need from you'),
    ul([
      'Photos of the frontage by day and by night, with rough dimensions',
      'Your name, menu and the story behind the food',
      'Any logo or brand material you already have',
      'Any signage rules from your landlord or building',
      'Your interior designer or sign fabricator, if you already have one',
      'When you plan to open',
    ]),
    p(
      'Send these through our [contact page](/contact). If you are opening in the capital region, see how we work [across Delhi NCR](/delhi-ncr), and find answers to common questions on our [FAQ page](/faq).',
    ),
  ],
  faqs: ['identityFromScratch', 'spatialBranding', 'fabrication', 'timeline', 'start'],
  projects: ['bollywood-kabab', 'chopra-soda'],
  articles: ['what-is-wayfinding'],
}

export const SECTOR_PAGES: Landing[] = [hospitals, realEstate, malls, restaurants]
