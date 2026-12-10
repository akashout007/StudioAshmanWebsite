import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Noto_Sans_Devanagari } from 'next/font/google'
import { HINDI_ARTICLES, hindiVersionOf } from '@/content/journal/hindi'
import { getArticle } from '@/content/journal'
import { Blocks } from '@/components/content/Rich'

// Devanagari is loaded here only, so English pages never download it
const devanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  display: 'swap',
  variable: '--font-devanagari',
})

interface Props {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return HINDI_ARTICLES.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props) {
  const hi = hindiVersionOf((await params).slug)
  if (!hi) return {}
  const en = `/journal/${hi.slug}`
  return {
    title: { absolute: hi.title },
    ...(hi.description ? { description: hi.description } : {}),
    // The pair points at each other; the English page adds hi-IN once this is reviewed (draft: false)
    alternates: { canonical: hi.path, languages: { 'hi-IN': hi.path, 'en-IN': en, 'x-default': en } },
    openGraph: { locale: 'hi_IN', url: hi.path, title: hi.title },
    ...(hi.draft ? { robots: { index: false, follow: true } } : {}),
  }
}

export default async function Page({ params }: Props) {
  const hi = hindiVersionOf((await params).slug)
  if (!hi) notFound()
  const en = getArticle(hi.slug)

  // The root layout sets lang="en-IN" on <html>; this page's content declares Hindi itself
  return (
    <article lang="hi-IN" className={`article article-hi ${devanagari.variable}`}>
      <header className="article-head ash-wrap">
        {hi.draft && (
          <p className="article-draft" role="note" lang="en-IN">
            Draft for review: the Hindi text is waiting for a native reviewer. Not published or indexed.
          </p>
        )}
        <h1>{hi.title}</h1>
      </header>
      <div className="article-layout ash-wrap">
        <div className="prose article-body">
          {hi.body.length > 0 ? <Blocks blocks={hi.body} /> : (
            <p lang="en-IN">
              {en && <>English version: <Link href={`/journal/${en.slug}`} hrefLang="en-IN">{en.title}</Link></>}
            </p>
          )}
        </div>
      </div>
    </article>
  )
}
