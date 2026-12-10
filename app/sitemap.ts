import type { MetadataRoute } from 'next'
import { PROJECTS } from '@/data/projects'
import { PAGES } from '@/content/pages'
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
    ...[PAGES.home, PAGES.work, PAGES.studio, PAGES.contact, PAGES.privacy].map((p) => entry(p.path, p.path === '/' ? 1 : 0.7)),
    ...PROJECTS.map((p) => entry(`/work/${p.slug}`, 0.6)),
  ]
}
