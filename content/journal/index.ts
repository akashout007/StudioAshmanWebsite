import type { Article } from './types'
import { article as whatIsWayfinding } from './what-is-wayfinding'
import { article as hospitalWayfinding } from './hospital-wayfinding-india'
import { article as signageVsWayfinding } from './signage-vs-wayfinding-vs-environmental-graphics'
import { article as townshipSignage } from './township-signage-guide'
import { article as mallWayfinding } from './mall-wayfinding'
import { article as restaurantFacade } from './restaurant-facade-signage'
import { article as spatialBranding } from './what-is-spatial-branding'
import { article as wayfindingProject } from './how-a-wayfinding-project-works'

export type { Article } from './types'

/** Every article, drafts included: drafts render at their URL with noindex, for review only. */
export const ARTICLES: Article[] = [
  whatIsWayfinding, hospitalWayfinding, signageVsWayfinding, townshipSignage,
  mallWayfinding, restaurantFacade, spatialBranding, wayfindingProject,
]

/** Live articles, newest first: the only ones in the journal index, the sitemap and related links. */
export const PUBLISHED = ARTICLES.filter((a) => !a.draft).sort((a, b) => b.published.localeCompare(a.published))

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug)

/** Published articles among the given slugs; a draft never gets linked. */
export const publishedArticles = (slugs: string[]) =>
  slugs.map((s) => PUBLISHED.find((a) => a.slug === s)).filter((a): a is Article => !!a)

export const JOURNAL_TITLE_SUFFIX = ' | Ashman Studio Journal'
