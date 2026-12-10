import type { Block, Faq } from '@/lib/content'
import type { FaqKey } from '@/content/faq'
import type { SectorSlug, ServiceSlug } from '@/lib/site'

/** A service, sector or location page. */
export type Landing = {
  path: string
  /** ≤60 characters, primary keyword first */
  title: string
  /** 140–155 characters, unique, written for the click, with the city where relevant */
  description: string
  /** Breadcrumb label and eyebrow */
  label: string
  /** One H1 holding the primary keyword; wrap the accent words in *asterisks* */
  h1: string
  /** One or two sentences under the H1 */
  lede: string
  /** 600–900 words. H2s only (H3 inside them if needed). */
  body: Block[]
  /** 4–6 questions: keys into the shared FAQ, then page-specific questions */
  faqs: (FaqKey | Faq)[]
  /** 2–4 project slugs from data/projects.ts, most relevant first */
  projects: string[]
  /** Published journal article slugs */
  articles: string[]
  /** Service pages: the service, for the Service schema and the /work?service= link */
  service?: ServiceSlug
  serviceType?: string
  /** Sector pages: the sector, for the /work?sector= link */
  sector?: SectorSlug
}
