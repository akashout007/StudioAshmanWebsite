import Image from 'next/image'
import Link from 'next/link'
import { PUBLISHED } from '@/content/journal'
import { PAGES } from '@/content/pages'
import { readingTime } from '@/lib/content'
import { SITE } from '@/lib/site'
import { breadcrumbLd } from '@/lib/schema'
import { pageMeta } from '@/lib/seo'
import JsonLd from '@/components/JsonLd'
import { formatDate } from '@/components/pages/ArticlePage'
import { CtaBand } from '@/components/sections'

export const metadata = pageMeta(PAGES.journal)

export default function JournalPage() {
  return (
    <>
      <JsonLd nodes={[breadcrumbLd([{ name: 'Journal', path: '/journal' }])]} />
      <div className="page-hero-wrap">
        <div className="page-hero">
          <div>
            <div role="navigation" aria-label="Breadcrumb" className="breadcrumb">
              <Link href="/" className="breadcrumb-link">{SITE.name}</Link>
              <span className="sep" aria-hidden="true">/</span>
              <span className="current" aria-current="page">Journal</span>
            </div>
            <h1><em>Journal</em>.</h1>
          </div>
          <p className="lede">
            Plain-language notes on wayfinding, signage and spatial branding, from the studio.
          </p>
        </div>
      </div>

      <section className="ash-section journal-list-wrap">
        <ul className="ash-wrap journal-list">
          {PUBLISHED.map((a) => (
            <li key={a.slug}>
              <Link href={`/journal/${a.slug}`} className="journal-card">
                <div className="journal-card-img">
                  <Image src={a.image.src} alt="" fill sizes="(max-width: 768px) 100vw, 40vw" style={{ objectFit: 'cover' }} />
                </div>
                <div className="journal-card-text">
                  <p className="journal-card-meta">
                    <time dateTime={a.published}>{formatDate(a.published)}</time> · {readingTime(a.body)} min read
                  </p>
                  <h2>{a.title}</h2>
                  <p>{a.description}</p>
                  <span className="journal-card-more">Read the article <span aria-hidden="true">→</span></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  )
}
