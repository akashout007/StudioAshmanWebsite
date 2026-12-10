import type { Metadata } from 'next'
import { SITE } from '@/lib/site'

export const DEFAULT_OG_IMAGE = '/og/ashman-studio.jpg'

/** Date the site's evergreen pages last changed, for the sitemap. */
export const SITE_UPDATED = '2026-12-11'

const BRAND_SUFFIX = ` | ${SITE.name}`

/** Adds " | Ashman Studio" when the title still fits in 60 characters; long titles keep their words instead. */
export const withBrand = (title: string, suffix = BRAND_SUFFIX) =>
  (title + suffix).length <= 60 ? title + suffix : title

export function pageMeta({ title, description, path, image = DEFAULT_OG_IMAGE, imageAlt, hindiPath, noindex, type = 'website', published, modified }: {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
  /** The reviewed Hindi version of this page, if one exists (adds hi-IN to hreflang) */
  hindiPath?: string
  /** Drafts: kept out of search results */
  noindex?: boolean
  type?: 'website' | 'article'
  published?: string
  modified?: string
}): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt ?? title }]
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      languages: { 'en-IN': path, ...(hindiPath ? { 'hi-IN': hindiPath } : {}), 'x-default': path },
    },
    openGraph: {
      type, siteName: SITE.name, locale: 'en_IN', url: path, title, description, images,
      ...(type === 'article' ? { publishedTime: published, modifiedTime: modified, authors: [SITE.name] } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  }
}
