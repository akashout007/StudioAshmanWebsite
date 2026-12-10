import { h2, h3, ol, p, ul } from '@/lib/content'
import type { Article } from './types'

export const article: Article = {
  slug: 'how-a-wayfinding-project-works',
  title: 'How a wayfinding project works: from site audit to installed signs, and what drives cost',
  seoTitle: 'How a Wayfinding Project Works, and What Drives Cost',
  description:
    'How a wayfinding project works, step by step: site audit, naming, sign family, design, fabrication and installation, plus the factors that shape the cost.',
  draft: true,
  published: '2026-12-11',
  updated: '2026-12-11',
  author: 'Ashman Studio',
  image: {
    src: '/projects/kaamya-greens/kaamya-greens-sign-location-plan-greater-noida.jpg',
    alt: 'Kaamya Greens, Greater Noida: sign layout for an apartment block, with every sign placed on the plan and coded by sign family',
  },
  body: [
    p(
      "Most people meet a wayfinding project at the very end, when the signs go up. By then, most of the real work is done. If you are planning one for a hospital, township, mall or office complex, it helps to know how a wayfinding project works from the start, so you know what you will be asked, what you will receive, and where the money goes.",
    ),
    p(
      "Here is the sequence we follow, in plain terms: audit, naming, sign family, design, fabrication and installation. On our site we group these into four stages: Discover, Story and Identity, Design the system, and Build. If you are new to the idea, our guide on [what wayfinding is](/journal/what-is-wayfinding) is a good starting point.",
    ),
    ol([
      "**Site audit**: understand the place and the people.",
      "**Naming**: agree what everything is called.",
      "**Sign family**: decide the types of sign the place needs.",
      "**Design**: draw every sign and place it on the plan.",
      "**Fabrication**: the signs are made, to drawings and specifications.",
      "**Installation**: the signs go up, and the system is checked on site.",
    ]),

    h2('1. Site audit'),
    p(
      "Everything starts with walking the site, or the drawings if it is not built yet. We want to understand who arrives, how, and where they need to go.",
    ),
    ul([
      "**Arrival.** Roads, gates, drop-offs, parking entrances, pedestrian routes, metro or bus stops nearby.",
      "**Routes.** The main journeys people make, and the reverse journeys, like getting back to the car.",
      "**Decision points.** Every junction, lobby, ramp or lift where someone has to choose a direction.",
      "**What is already there.** Existing signs, what they say, and whether they agree with each other.",
      "**Sightlines.** What can be seen from the approach road, and from where.",
    ]),
    p(
      "On our [Central Square](/work/central-square) project in North Delhi, this stage included mapping sightlines from Rani Jhansi Flyover, Gaushala Road and Pratap Nagar Metro, and a user journey for vehicle entries, drop-offs and parking routes across three plazas.",
    ),
    p(
      "If the project also needs a brand, this is when we hold a brand workshop, so the signs and the identity grow from the same story.",
    ),

    h2('2. Naming'),
    p(
      "This is the step people most often skip, and the one that matters most. Before anyone draws a sign, everyone has to agree on what each place is called.",
    ),
    p(
      "Is it Tower 3 or Tower C? Block B or the OPD block? Basement 1 or Level -1? Is the main entrance Gate 1, or the North Gate? These sound like small questions, but if the sign, the map, the lift and the reception staff all use different words, visitors get lost no matter how good the signs look.",
    ),
    p("Out of this step come a few simple documents:"),
    ul([
      "A list of destinations and their agreed names, in every language the signs will use.",
      "A hierarchy, showing which destinations are signed from far away and which only appear close by.",
      "Numbering rules for floors, towers, gates, rooms or units.",
    ]),
    p(
      "At Central Square, the information hierarchy runs from the city, to the plaza, to tenants, parking and back of house. That order decides what appears on each sign.",
    ),

    h2('3. Sign family'),
    p(
      "Next we work out what kinds of sign the place needs. Not every sign is different. Most sites need a small number of sign types, used many times.",
    ),
    p("A typical family might include:"),
    ul([
      "**Identification.** Facade letters, building and tower identity, room plates.",
      "**Directional.** Vehicular pylons, pedestrian pylons, hanging signs, wall-mounted arrows.",
      "**Information.** Site maps, floor directories, lift lobby panels.",
      "**Regulatory and safety.** Fire exits, clearance heights, no entry, back-of-house warnings.",
    ]),
    p(
      "Each type gets a code. In our [Regency Kanpur Hospital](/work/regency-hospital) concept, for example, EXT-DR01 is the vehicular directional sign with the gate number and a 24 x 7 Emergency pylon, EXT-DR02 is the bilingual OPD drop-off sign, and INT-DR03 is the corridor directional. Codes like these follow each sign through drawings, fabrication and installation.",
    ),

    h2('4. Design'),
    p(
      "Now the system gets its look and its detail. This is where wayfinding and [brand identity](/services/brand-identity) meet.",
    ),
    h3('The visual language'),
    ul([
      "**Typography**, chosen and sized for viewing distance. At [Kaamya Greens](/work/kaamya-greens) in Greater Noida, the type is Lato Regular and Satista, sized for viewing distance.",
      "**Arrows and pictograms**, drawn on a grid so they all match.",
      "**Colour**, sometimes used to code zones, plazas or parking levels.",
      "**Materials and finishes**, such as the brass and matt grey used at [Mall of Expressway](/work/mall-of-expressway).",
    ]),
    h3('Sign drawings and the location plan'),
    p(
      "Every sign type is drawn with its dimensions, materials, mounting and lighting. Then every individual sign is placed on the site plan, with its code and its exact message. At Kaamya Greens, every sign in an apartment block was placed on the plan and coded by family.",
    ),
    // UNSURE: confirm mockup and finish reviews happen at this stage on every project.
    p(
      "The result is a package a fabricator can price and build from: drawings, specifications and a message schedule. This is also when you review mockups and finishes, before anything is made.",
    ),

    h2('5. Fabrication'),
    p(
      "We do not fabricate signs ourselves. We prepare drawings and specifications for fabrication, then work with the fabricators to make sure what is built matches what was designed.",
    ),
    // UNSURE: confirm the studio reviews shop drawings, samples and prototypes as standard.
    p(
      "That means reviewing shop drawings, checking material and finish samples, and looking at prototypes of key signs. For the [Bollywood Kabab](/work/bollywood-kabab) facade in Greater Noida, the drawings included an exploded view of the channel letter, showing the acrylic face, aluminium channel, LED modules and mounting.",
    ),

    h2('6. Installation'),
    p(
      "We supervise installation with the fabricators. Signs go up in the locations on the plan, at the heights and angles drawn, with the right message on each one.",
    ),
    // UNSURE: confirm a post-installation walk-through is standard studio practice.
    p(
      "Then we walk the routes again, as a visitor would. A sign that looked right on paper can be hidden by a pillar, a tree or a parked car. This walk is where those last fixes are caught.",
    ),

    h2('What drives the cost of a wayfinding project'),
    p(
      "We cannot quote a number in an article, because every site is different. But the cost is shaped by a fairly predictable set of factors. Knowing them helps you plan and compare proposals.",
    ),
    ul([
      "**Site size and complexity.** A single building with one entrance needs far less planning than a campus with several gates, towers and basement levels.",
      "**Number of sign types.** Each new type has to be designed, drawn and often prototyped. A tight family keeps this down.",
      "**Number of signs.** More signs means more fabrication and installation, even if they share one design.",
      "**Materials.** Brass, stainless steel, stone or custom finishes cost more than standard panels, and take more care to fabricate.",
      "**Illumination.** Lit signs need electrical work, power at the location and a plan for maintenance.",
      "**Languages.** Every added language means more translation, checking and space on each sign.",
      "**Brand identity.** If the project needs a new identity as well as signage, that is extra design work, though it means the two are built from one story.",
    ]),
    p(
      "The most useful thing you can do to control cost is involve a wayfinding designer early. It is far cheaper to get names, numbering and sign locations right on drawings than to fix them after the signs are up.",
    ),
    p(
      "You can read more on our [wayfinding and signage](/services/wayfinding-signage) page, or in the [FAQ](/faq).",
    ),

    p(
      "If you have a site in mind and want to know what the process would look like for you, [start a project](/contact) with us or [chat on WhatsApp](https://wa.me/918383027996).",
    ),
  ],
  sources: [],
  services: ['wayfinding-signage', 'brand-identity', 'spatial-branding'],
  sectors: ['hospitals', 'real-estate', 'malls-mixed-use'],
  projects: ['central-square', 'regency-hospital', 'kaamya-greens', 'mall-of-expressway', 'bollywood-kabab'],
}
