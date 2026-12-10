// JSON-LD builders. Every node points back to the Organization by @id rather than repeating it.
import type { Faq } from '@/lib/content'
import { plainText } from '@/lib/content'
import { AREA_SERVED, SITE } from '@/lib/site'

export const ORG_ID = `${SITE.url}/#organization`
const abs = (path: string) => (path.startsWith('http') ? path : `${SITE.url}${path === '/' ? '' : path}`)

const STATES: readonly string[] = ['Uttar Pradesh', 'Punjab', 'Haryana', 'Rajasthan']
export const areaServed = AREA_SERVED.map((name) => ({ '@type': STATES.includes(name) ? 'State' : 'City', name }))

/** Home is implied as the first crumb. */
export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  }
}

export function faqLd(faqs: Faq[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: plainText(f.a) },
    })),
  }
}

export function serviceLd({ name, description, path, serviceType }: {
  name: string; description: string; path: string; serviceType: string
}) {
  return {
    '@type': 'Service',
    '@id': `${abs(path)}#service`,
    name,
    serviceType,
    description,
    url: abs(path),
    provider: { '@id': ORG_ID },
    areaServed,
  }
}

export function articleLd({ title, description, path, image, published, updated }: {
  title: string; description: string; path: string; image: string; published: string; updated: string
}) {
  return {
    '@type': 'Article',
    headline: title,
    description,
    url: abs(path),
    mainEntityOfPage: abs(path),
    image: [abs(image)],
    datePublished: published,
    dateModified: updated,
    author: { '@type': 'Organization', '@id': ORG_ID, name: SITE.name, url: SITE.url },
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-IN',
  }
}

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes })
