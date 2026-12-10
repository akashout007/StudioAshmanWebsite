import type { Metadata } from 'next'
import './globals.css'
import { fontVariables } from './fonts'
import Cursor from '@/components/Cursor'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import PlayButton from '@/components/play/PlayButton'
import { PREPAINT_SCRIPT } from '@/lib/play/prepaint'
import JsonLd from '@/components/JsonLd'
import { EMAIL, LINKS, SITE, STUDIOS } from '@/lib/site'
import { DEFAULT_OG_IMAGE, pageMeta } from '@/lib/seo'
import { PAGES } from '@/content/pages'
import { ORG_ID, areaServed } from '@/lib/schema'

// Search Console and Bing Webmaster Tools ownership tokens. Set in Vercel before the build; see .env.example.
const GOOGLE_VERIFICATION = process.env.GOOGLE_SITE_VERIFICATION
const BING_VERIFICATION = process.env.BING_SITE_VERIFICATION

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? SITE.url),
  ...pageMeta(PAGES.home),
  applicationName: SITE.name,
  verification: {
    ...(GOOGLE_VERIFICATION ? { google: GOOGLE_VERIFICATION } : {}),
    ...(BING_VERIFICATION ? { other: { 'msvalidate.01': BING_VERIFICATION } } : {}),
  },
}

const nodes = [
  {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    url: SITE.url,
    description: SITE.metaDescription,
    logo: `${SITE.url}/icon.png`,
    founder: { '@type': 'Person', name: SITE.founder },
    email: EMAIL.work,
    sameAs: [LINKS.linkedin, LINKS.instagram],
    areaServed,
  },
  ...STUDIOS.map((st) => ({
    '@type': 'ProfessionalService',
    '@id': `${SITE.url}/#${st.key}`,
    name: SITE.name,
    parentOrganization: { '@id': ORG_ID },
    url: SITE.url,
    image: `${SITE.url}${DEFAULT_OG_IMAGE}`,
    email: EMAIL.work,
    telephone: st.schema.telephone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: st.schema.streetAddress,
      addressLocality: st.schema.addressLocality,
      ...(st.schema.postalCode ? { postalCode: st.schema.postalCode } : {}),
      addressCountry: st.schema.addressCountry,
    },
    hasMap: st.mapsUrl,
    areaServed: st.key === 'dubai'
      ? areaServed.filter((a) => a.name === 'Dubai')
      : areaServed.filter((a) => a.name !== 'Dubai'),
  })),
]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Saved Play colours and fonts, applied before first paint */}
        <script dangerouslySetInnerHTML={{ __html: PREPAINT_SCRIPT }} />
      </head>
      <body>
        <JsonLd nodes={nodes} />
        <a href="#main" className="skip-link">Skip to content</a>
        <Cursor />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <PlayButton />
      </body>
    </html>
  )
}
