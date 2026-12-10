import Image from 'next/image'
import Link from 'next/link'
import { getProject, type Project } from '@/data/projects'
import type { Article } from '@/content/journal'
import { readingTime, type Block } from '@/lib/content'
import { CTA, EXTERNAL, LINKS, SITE, sectorBySlug, serviceBySlug } from '@/lib/site'
import { articleLd, breadcrumbLd } from '@/lib/schema'
import JsonLd from '@/components/JsonLd'
import ProjectCard from '@/components/ProjectCard'
import { Blocks, headingId, Inline } from '@/components/content/Rich'

/** "11 December 2026" */
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

// A table of contents helps once a post has this many sections
const TOC_MIN_SECTIONS = 4

export default function ArticlePage({ article }: { article: Article }) {
  const path = `/journal/${article.slug}`
  const sections = article.body.filter((b): b is Extract<Block, { type: 'h2' }> => b.type === 'h2')
  const projects = article.projects.map(getProject).filter((p): p is Project => !!p)
  const services = article.services.map(serviceBySlug).filter((s) => !!s)
  const sectors = article.sectors.map(sectorBySlug).filter((s) => !!s?.page)

  return (
    <article className="article">
      <JsonLd nodes={[
        breadcrumbLd([{ name: 'Journal', path: '/journal' }, { name: article.title, path }]),
        articleLd({ title: article.title, description: article.description, path, image: article.image.src, published: article.published, updated: article.updated }),
      ]} />
      <header className="article-head ash-wrap">
        <div role="navigation" aria-label="Breadcrumb" className="breadcrumb">
          <Link href="/" className="breadcrumb-link">{SITE.name}</Link>
          <span className="sep" aria-hidden="true">/</span>
          <Link href="/journal" className="breadcrumb-link">Journal</Link>
        </div>
        {article.draft && <p className="article-draft" role="note">Draft for review: not published or indexed.</p>}
        <h1>{article.title}</h1>
        <p className="article-meta">
          <span>By {article.author}</span>
          <span>Published <time dateTime={article.published}>{formatDate(article.published)}</time></span>
          {article.updated !== article.published && (
            <span>Updated <time dateTime={article.updated}>{formatDate(article.updated)}</time></span>
          )}
          <span>{readingTime(article.body)} min read</span>
        </p>
      </header>

      <figure className="article-figure ash-wrap">
        <div className="article-figure-img">
          <Image src={article.image.src} alt={article.image.alt} fill priority sizes="(max-width: 1280px) 100vw, 1184px" style={{ objectFit: 'cover' }} />
        </div>
      </figure>

      <div className="article-layout ash-wrap">
        {sections.length >= TOC_MIN_SECTIONS && (
          <div role="navigation" className="article-toc" aria-labelledby="toc-title">
            <h2 id="toc-title" className="article-toc-title">On this page</h2>
            <ol>
              {sections.map((h) => <li key={headingId(h)}><a href={`#${headingId(h)}`}>{h.text}</a></li>)}
            </ol>
          </div>
        )}
        <div className="prose article-body">
          <Blocks blocks={article.body} />

          {article.sources.length > 0 && (
            <section className="article-sources" aria-labelledby="sources">
              <h2 id="sources">Sources</h2>
              <ul>
                {article.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} {...EXTERNAL}>{s.title}<span className="sr-only"> (opens in a new tab)</span></a>, {s.publisher}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {(services.length > 0 || sectors.length > 0) && (
            <section className="article-sources" aria-labelledby="related-services">
              <h2 id="related-services">Where we can help</h2>
              <ul>
                {services.map((s) => <li key={s.slug}><Link href={s.page}>{s.name}</Link>: {s.line}</li>)}
                {sectors.map((s) => s?.page && <li key={s.slug}><Link href={s.page}>{s.name}</Link></li>)}
              </ul>
            </section>
          )}
        </div>
      </div>

      {projects.length > 0 && (
        <section className="landing-related" aria-labelledby="related-work">
          <div className="ash-wrap landing-related-head">
            <h2 id="related-work" className="ash-eyebrow muted"><span className="dash" />Related brand stories</h2>
          </div>
          <div className="selected-grid">
            {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
        </section>
      )}

      <section className="story-cta article-cta">
        <div className="ash-wrap story-cta-inner">
          <h2><Inline text="Planning a building, a brand or a *space*?" /></h2>
          <div className="cta-actions">
            <Link href="/contact" className="btn-primary">{CTA.primary}</Link>
            <a href={LINKS.whatsapp} {...EXTERNAL} className="btn-whatsapp">{CTA.whatsapp} ↗</a>
          </div>
        </div>
      </section>
    </article>
  )
}
