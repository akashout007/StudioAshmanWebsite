import { notFound } from 'next/navigation'
import { ARTICLES, JOURNAL_TITLE_SUFFIX, getArticle } from '@/content/journal'
import { hindiVersionOf } from '@/content/journal/hindi'
import ArticlePage from '@/components/pages/ArticlePage'
import { pageMeta, withBrand } from '@/lib/seo'

interface Props {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

// Drafts get a page too, so they can be reviewed at their real URL, but it is noindex
export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props) {
  const article = getArticle((await params).slug)
  if (!article) return {}
  const hindi = hindiVersionOf(article.slug)
  return pageMeta({
    title: withBrand(article.seoTitle ?? article.title, JOURNAL_TITLE_SUFFIX),
    description: article.description,
    path: `/journal/${article.slug}`,
    image: article.image.src,
    imageAlt: article.image.alt,
    type: 'article',
    published: article.published,
    modified: article.updated,
    noindex: article.draft,
    // hi-IN joins hreflang only once the Hindi version has been reviewed and published
    hindiPath: hindi && !hindi.draft ? hindi.path : undefined,
  })
}

export default async function Page({ params }: Props) {
  const article = getArticle((await params).slug)
  if (!article) notFound()
  return <ArticlePage article={article} />
}
