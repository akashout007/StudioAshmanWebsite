import type { Block } from '@/lib/content'
import type { SectorSlug, ServiceSlug } from '@/lib/site'

export type Source = { title: string; url: string; publisher: string }

export type Article = {
  slug: string
  title: string
  /** Shorter title for the search result when the headline runs past 60 characters */
  seoTitle?: string
  /** 140–155 characters, written for the search result. */
  description: string
  /** Drafts render with noindex and stay out of the journal index and the sitemap. */
  draft: boolean
  /** ISO dates, YYYY-MM-DD */
  published: string
  updated: string
  /** Until an author bio exists, articles are by the studio. */
  author: 'Ashman Studio'
  /** Shown on the index and used for the Article schema image. */
  image: { src: string; alt: string }
  body: Block[]
  sources: Source[]
  services: ServiceSlug[]
  sectors: SectorSlug[]
  /** Project slugs from data/projects.ts */
  projects: string[]
}
