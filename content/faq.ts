import type { Faq } from '@/lib/content'

// The studio FAQ, word for word as approved. /faq shows all of them; service, sector and location
// pages reuse a relevant few by key (never the whole list).
export const FAQ = {
  wayfinding: {
    q: 'What is wayfinding?',
    a: 'Wayfinding is everything that helps people understand where they are, where they need to go and how to get there: signs, but also names and numbering, maps, landmarks, colour, light and the layout of the space itself. Good wayfinding means visitors find their way without having to ask.',
  },
  signageVsWayfinding: {
    q: 'What is the difference between signage and wayfinding?',
    a: 'Signage is the physical boards and graphics. Wayfinding is the plan behind them: where people make decisions, what every place is called, which sign goes where and what it says. A building can have hundreds of sign boards and still be confusing if there is no wayfinding plan behind them.',
  },
  spatialBranding: {
    q: 'What is spatial branding?',
    a: 'Spatial branding carries a brand off the screen and into real places: facades, entrances, interiors, wayfinding, environmental graphics and activations. The aim is that a visitor feels the brand in the space, not just sees the logo.',
  },
  identityFromScratch: {
    q: 'Do you design brand identities from scratch?',
    a: 'Yes. We build brand identities from the first idea: strategy, name, logo, visual system and brand story, then carry them into digital, print and physical spaces so everything tells the same story.',
  },
  fabrication: {
    q: 'Do you also make and install the sign boards?',
    a: 'We design the complete system and prepare the drawings and specifications for fabrication. We then supervise fabrication and installation with fabricators, so what gets built matches the design.',
  },
  bilingual: {
    q: 'Can you design bilingual Hindi and English signage?',
    a: 'Yes. Bilingual signage is standard in most of our North Indian projects, especially hospitals and public spaces. We plan both scripts from the start so neither looks like an afterthought, and we use pictograms for visitors who may not read either.',
  },
  hospitals: {
    q: 'Do you work on hospital signage and wayfinding?',
    a: 'Yes. Hospital wayfinding has to work for patients and attendants who are stressed, unfamiliar with the campus and often more comfortable in Hindi or a regional language. We work with your administration and quality teams so the signage supports requirements such as Kayakalp and NABH.',
  },
  cities: {
    q: 'Which cities do you work in?',
    a: 'Our head studio is in New Delhi and we work across Delhi NCR (Delhi, Gurugram, Noida, Greater Noida, Faridabad and Ghaziabad), Uttar Pradesh, Punjab, Haryana, Chandigarh and Rajasthan. Our Dubai studio works with clients across the Gulf.',
  },
  architects: {
    q: 'Can you work with our architect or interior designer?',
    a: 'Yes, and it works best when we join early. We coordinate with architects, interior designers, MEP and facility teams so signs have the right walls, power and sightlines, instead of being added at the end.',
  },
  cost: {
    q: 'How much does a wayfinding or signage project cost?',
    a: 'Every project is scoped and priced to its requirements. Cost depends on the size of the site, the number of sign types and signs, materials, illumination, languages and whether we are also creating the brand identity. Share your project and we will come back with a proposal.',
  },
  timeline: {
    q: 'How long does a project take?',
    a: 'It depends on the size and stage of the project. A restaurant facade moves much faster than a hospital campus or a township. After a site visit or a look at your drawings, we share a timeline for each stage: audit, design, approvals, fabrication and installation.',
  },
  start: {
    q: 'How do we start?',
    a: 'Send us a brief through the contact form or WhatsApp. Tell us what you are building, where, and when you need it. We reply within two working days.',
  },
} satisfies Record<string, Faq>

export type FaqKey = keyof typeof FAQ
export const ALL_FAQS: Faq[] = Object.values(FAQ)
