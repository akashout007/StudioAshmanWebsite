import type { MetadataRoute } from 'next'
import { PROJECTS } from '@/data/projects'
import { PAGES } from '@/content/pages'
import { SERVICE_PAGES } from '@/content/landing/services'
import { SECTOR_PAGES } from '@/content/landing/sectors'
import { DELHI_NCR } from '@/content/landing/delhi-ncr'
import { PUBLISHED } from '@/content/journal'
import { SITE } from '@/lib/site'
import { SITE_UPDATED } from '@/lib/seo'

// Indexable pages only: drafts and noindex pages never appear here.
export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number, lastModified = SITE_UPDATED) => ({
    url: `${SITE.url}${path === '/' ? '' : path}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority,
  })
  return [
    ...Object.values(PAGES).map((p) => entry(p.path, p.path === '/' ? 1 : 0.7)),
    ...[...SERVICE_PAGES, ...SECTOR_PAGES, DELHI_NCR].map((p) => entry(p.path, 0.8)),
    ...PROJECTS.map((p) => entry(`/work/${p.slug}`, 0.6)),
    ...PUBLISHED.map((a) => entry(`/journal/${a.slug}`, 0.6, a.updated)),
  ]
}
