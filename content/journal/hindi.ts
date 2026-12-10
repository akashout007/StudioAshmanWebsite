import type { Block } from '@/lib/content'

export type HindiArticle = {
  /** The English article this translates */
  slug: string
  path: string
  title: string
  description: string
  /** Stays true until a native Hindi reviewer has written and approved the body */
  draft: boolean
  /** Written by a native Hindi reviewer. Never machine-translated. */
  body: Block[]
}

export const HINDI_ARTICLES: HindiArticle[] = [
  {
    slug: 'what-is-wayfinding',
    path: '/hi/journal/what-is-wayfinding',
    title: 'वेफाइंडिंग क्या है और आपकी बिल्डिंग को इसकी ज़रूरत क्यों है?',
    // Hindi meta description to be written by the reviewer
    description: '',
    draft: true,
    body: [],
  },
]

export const hindiVersionOf = (slug: string) => HINDI_ARTICLES.find((a) => a.slug === slug)
