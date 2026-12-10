import { h2, ol, p, ul } from '@/lib/content'
import type { Article } from './types'

// Body text as approved. Links are added on the existing words only.
export const article: Article = {
  slug: 'what-is-wayfinding',
  title: 'What is wayfinding, and why does your building need it?',
  description:
    'Wayfinding is how people find their way through a place. What it means, how it differs from signage, and why hospitals, malls and townships in North India need it.',
  draft: false,
  published: '2026-12-11',
  updated: '2026-12-11',
  author: 'Ashman Studio',
  image: {
    src: '/projects/regency-kanpur-hospital/regency-kanpur-hospital-bilingual-corridor-directional-sign-kanpur.jpg',
    alt: 'Regency Kanpur Hospital, Kanpur: bilingual Hindi and English corridor directional sign from our wayfinding concept',
  },
  body: [
    p('Think of the last time you were lost inside a building. A hospital corridor that split three ways, a mall basement where every pillar looked the same, a township where the guard pointed vaguely towards "Tower C". You were not careless. The building simply never told you where to go.'),
    p('That is what wayfinding fixes.'),
    h2('What wayfinding means'),
    p('Wayfinding is everything that helps a person understand where they are, where they need to go and how to get there, and to feel sure along the way. Signs are part of it, but so are the names and numbers of places, maps and directories, landmarks, colour, light, materials and the layout of the space itself. When wayfinding works, nobody notices it. People simply arrive.'),
    h2('Wayfinding is not the same as signage'),
    p('Signage is the objects: the boards, the plates, the arrows. Wayfinding is the plan behind them. It decides where people make decisions, what every place is called, which sign goes where and what it says. A building can have hundreds of sign boards and still be confusing if they use different names for the same place, appear after the turning instead of before it, or compete with advertising for attention.'),
    h2('The five questions every visitor asks'),
    p('A good wayfinding system quietly answers five questions, in order:'),
    ol([
      'Where am I?',
      'Where is the place I need?',
      'Which way do I go?',
      'Am I still going the right way?',
      'Have I arrived, and how do I get back out?',
    ]),
    p('If any one of these goes unanswered, people stop and ask, which costs them time and costs your staff attention.'),
    h2('Why it matters for buildings in North India'),
    p("**[Hospitals](/sectors/hospitals).** Patients and attendants arrive stressed, often for the first time, and many are more comfortable reading Hindi or a regional language than English. Government of India's [Kayakalp guidance for hospitals](https://vikaspedia.in/health/sanitation-and-hygiene/swachhta_abhiyaan_guidelines/hospital-facility-appearance) says signage should be at least bilingual: English plus Hindi or the local language. Good hospital wayfinding also means fewer people stopping doctors and nurses to ask for directions."),
    p('**[Malls and mixed-use developments](/sectors/malls-mixed-use).** Visitors move from parking to shops to food courts and back to the right parking level. Tenants depend on being found, and a confusing mall quietly loses footfall.'),
    p('**[Residential townships and societies](/sectors/real-estate).** Guests, delivery riders, cabs and ambulances all need to find the right gate and the right tower, at night as well as in daylight.'),
    p('**[Restaurants and retail](/sectors/restaurants).** The facade sign is the first advertisement a brand gets. From a busy road, it decides whether people stop.'),
    h2('What good wayfinding looks like here'),
    ul([
      '**Bilingual by design.** Hindi and English, plus Punjabi or another script where the audience needs it, planned together so neither looks like an afterthought.',
      '**Readable in real conditions:** from a distance, in harsh sun, dust and monsoon rain, and after dark.',
      '**Pictograms** that work for visitors who may not read either script.',
      '**One name for every place,** used the same way on the map, the sign, the lift panel and by the reception staff.',
      '**Designed with the brand,** so the signs look like they belong to the place instead of being bolted on later.',
    ]),
    h2('How a wayfinding project works'),
    p('It usually starts with a site audit: walking the routes visitors actually take. Then comes naming and numbering, a sign family and a placement plan, design and prototypes, and finally [fabrication drawings and supervision of installation](/services/wayfinding-signage). The earlier wayfinding joins the design process, the better it works, because signs need walls, power and clear sightlines.'),
    h2('When to bring in a wayfinding designer'),
    p('At the architecture or interior design stage, when you are rebranding or expanding, or the moment you notice your staff giving the same directions again and again.'),
    p('If you are planning a hospital, a mall, a township or a brand space in North India, we would be glad to walk it with you. [Start a project](/contact) or [chat on WhatsApp](https://wa.me/918383027996?text=Hi%20Ashman%20Studio%2C%20I%27d%20like%20to%20discuss%20a%20project.).'),
  ],
  sources: [
    {
      title: 'Hospital Appearance (Kayakalp guidelines on signage)',
      url: 'https://vikaspedia.in/health/sanitation-and-hygiene/swachhta_abhiyaan_guidelines/hospital-facility-appearance',
      publisher: 'Vikaspedia, Government of India',
    },
    {
      title: 'Implementation of Wayfinding Signage in Public Hospitals and Its Evaluation Towards Quality Improvement',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11345034/',
      publisher: 'Cureus, via PubMed Central',
    },
  ],
  services: ['wayfinding-signage'],
  sectors: ['hospitals', 'malls-mixed-use', 'real-estate', 'restaurants-cafes'],
  projects: ['regency-hospital', 'mall-of-expressway', 'kaamya-greens', 'bollywood-kabab'],
}
