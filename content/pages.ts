// Titles and meta descriptions for the site's fixed pages. Descriptions are 140–155 characters and
// unique (tests/seo.test.ts checks); service, sector, location and journal pages carry their own.

export type PageMeta = { path: string; title: string; description: string }

export const PAGES = {
  home: {
    path: '/',
    title: 'Ashman Studio: Wayfinding & Spatial Branding in Delhi NCR',
    description:
      'Wayfinding, signage and spatial branding studio in New Delhi. We design brand identities, sign boards and wayfinding for hospitals, malls and townships.',
  },
  work: {
    path: '/work',
    title: 'Brand Stories: Wayfinding & Branding Work | Ashman Studio',
    description:
      'Brand stories by Ashman Studio: wayfinding and signage for malls, townships and hospitals, plus brand identities and collateral, from Delhi NCR and Dubai.',
  },
  studio: {
    path: '/studio',
    title: 'About the Studio | Ashman Studio',
    description:
      'Ashman Studio is a spatial branding studio founded by Akash Manna in New Delhi. We build brands from the first idea to the last installed sign board.',
  },
  contact: {
    path: '/contact',
    title: 'Start a Project | Ashman Studio',
    description:
      'Tell Ashman Studio about your brand or space. Send a brief, chat on WhatsApp or call our studios in New Delhi and Dubai. We reply in two working days.',
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy | Ashman Studio',
    description:
      'What Ashman Studio collects through its contact form, why we collect it, who handles it, and how to ask for your details to be corrected or deleted.',
  },
  faq: {
    path: '/faq',
    title: 'Wayfinding & Signage FAQ | Ashman Studio',
    description:
      'Answers on wayfinding, signage, spatial branding, bilingual Hindi and English sign boards, hospital projects, costs, timelines and how to start with us.',
  },
  journal: {
    path: '/journal',
    title: 'Journal: Wayfinding & Spatial Branding | Ashman Studio',
    description:
      'Plain-language articles from Ashman Studio on wayfinding, signage and spatial branding for hospitals, malls, townships and restaurants in North India.',
  },
} satisfies Record<string, PageMeta>
