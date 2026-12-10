import { h2, h3, ol, p, ul } from '@/lib/content'
import type { Landing } from './types'

// The one location page for Delhi NCR. Name only project locations that are in data/projects.ts,
// and make no claims about any city's rules, neighbourhoods or markets.

export const DELHI_NCR: Landing = {
  path: '/delhi-ncr',
  label: 'Delhi NCR',
  title: 'Signage & Branding Studio in Delhi NCR | Ashman Studio',
  description:
    'Signage, wayfinding and brand design for Delhi, Gurugram, Noida, Greater Noida, Faridabad and Ghaziabad, from our studio in Chittaranjan Park, New Delhi.',
  h1: 'Signage and wayfinding design *across Delhi NCR*',
  lede:
    'From our head studio in Chittaranjan Park, New Delhi, we design signage, wayfinding and brand identities for projects in Delhi, Gurugram, Noida, Greater Noida, Faridabad and Ghaziabad.',
  body: [
    h2('Who this is for'),
    p(
      'This page is for anyone building or refreshing a place in the capital region: hospitals, housing developers, mall and commercial complex owners, restaurant and café owners, and the architects and interior designers working with them. If you need signage and wayfinding design in Delhi, Gurugram, Noida, Greater Noida, Faridabad or Ghaziabad, this is how working with us looks.',
    ),

    h2('Working with a studio based in New Delhi'),
    p(
      'Our head studio is at Market No. 4, Chittaranjan Park, New Delhi 110019. For projects across NCR, that makes the parts of the work that need us on site easier to arrange.',
    ),
    ul([
      'Site audits: we walk the site the way visitors do, from the approach road to the last room, before we design anything.',
      'Workshops: we can meet you and your team in person to shape the brand story and agree names.',
      'Coordination: we sit with your architect, interior designer, MEP and facility teams, so signs get the right walls, power and sightlines.',
      'Installation: we supervise fabrication and installation with fabricators, so what gets built matches the drawings.',
    ]),
    p(
      'We design the system and prepare the drawings and specifications. We do not fabricate sign boards ourselves, but we stay with the project until they are up.',
    ),

    h2('How NCR projects differ by building type'),
    p(
      'The same city can hold very different briefs. What matters most is the kind of building and who walks through it.',
    ),
    h3('Hospitals'),
    p(
      'Patients and attendants are often stressed and new to the campus, and many read Hindi more easily than English. Signage is planned in both scripts from the start. See [hospital signage design](/sectors/hospitals).',
    ),
    h3('Townships and societies'),
    p(
      'Residents, guests, cabs and delivery riders all need the right tower, gate and parking level. See [township and society signage](/sectors/real-estate).',
    ),
    h3('Malls and commercial complexes'),
    p(
      'Several entries, basement parking and many tenants have to be read as one place. See [mall signage design](/sectors/malls-mixed-use).',
    ),
    h3('Restaurants and cafés'),
    p(
      'The facade has to be spotted from the street, and the menu and packaging have to match it. See [restaurant signage design](/sectors/restaurants).',
    ),

    h2('Our work in and around Delhi NCR'),
    ul([
      '[Mall of Expressway](/work/mall-of-expressway), Greater Noida: built signage and wayfinding for a retail mall with studio apartments.',
      '[Kaamya Greens](/work/kaamya-greens), Greater Noida: built signage and wayfinding for a mixed-use residential development.',
      '[Bollywood Kabab](/work/bollywood-kabab), Greater Noida: cinema-inspired brand identity and facade signage for a kebab restaurant.',
      '[Central Square](/work/central-square), North Delhi: signage and wayfinding for a three-plaza commercial complex, in progress.',
      '[ArtNest Studio](/work/artnest-studio), Faridabad: brand identity for a community art studio.',
      '[Delhigrapher](/work/delhigrapher), New Delhi: brand identity for a wedding photography practice.',
    ]),
    p(
      'Beyond NCR, we developed a bilingual wayfinding concept for [Regency Kanpur Hospital](/work/regency-hospital) in Kanpur, and brand collaterals for [Chopra\'s Lemon Soda](/work/chopra-soda), a soda bar in Zira, Punjab. We also work across Uttar Pradesh, Punjab, Haryana, Chandigarh and Rajasthan.',
    ),

    h2('What we can do for you'),
    ul([
      '[Wayfinding and signage design](/services/wayfinding-signage): the plan, the sign family, drawings and installation supervision',
      '[Brand identity and storytelling](/services/brand-identity): name, logo, visual system and the story the brand tells',
      '[Spatial branding](/services/spatial-branding): facades, entrances, interiors and environmental graphics',
      '[Digital and brand collateral](/services/digital-brand-collateral): menus, packaging, stationery and everything the brand puts out',
    ]),
    p(
      'If you are new to the subject, our article on [what wayfinding is](/journal/what-is-wayfinding) explains the five questions every visitor is asking, and why more signs are not always the answer.',
    ),

    h2('How the process works'),
    p(
      'Every project follows [how we work](/studio#how-we-work), in four stages.',
    ),
    ol([
      'Discover: a site audit and a brand workshop.',
      'Story & Identity: the narrative and the visual system.',
      'Design the system: digital and spatial, as one.',
      'Build: fabrication and installation supervision.',
    ]),

    h2('What to send us'),
    ul([
      'What you are building, and where in NCR it is',
      'Site plans, floor plans or photos of the existing space',
      'The stage the project is at, and who else is on the team',
      'Any brand guidelines you already have',
      'When you need things in place',
    ]),
    p(
      'Send your brief through our [contact page](/contact) and we will reply within two working days. Common questions about cost, timelines and fabrication are answered on our [FAQ page](/faq).',
    ),
  ],
  faqs: ['cities', 'architects', 'fabrication', 'cost', 'start'],
  projects: ['mall-of-expressway', 'kaamya-greens', 'central-square', 'bollywood-kabab'],
  articles: ['what-is-wayfinding'],
}
