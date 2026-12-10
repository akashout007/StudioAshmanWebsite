import Link from 'next/link'
import { getProject, workHref, type Project } from '@/data/projects'
import { FAQ } from '@/content/faq'
import { publishedArticles } from '@/content/journal'
import type { Landing } from '@/content/landing/types'
import type { Faq } from '@/lib/content'
import { CTA, EXTERNAL, LINKS, SITE } from '@/lib/site'
import { breadcrumbLd, faqLd, serviceLd } from '@/lib/schema'
import JsonLd from '@/components/JsonLd'
import ProjectCard from '@/components/ProjectCard'
import FaqList from '@/components/content/FaqList'
import { Blocks } from '@/components/content/Rich'
import { CtaBand } from '@/components/sections'

/** "*Wayfinding* and signage" → Wayfinding in the accent italic */
export function AccentTitle({ text }: { text: string }) {
  return <>{text.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}</>
}

export const faqsOf = (page: Landing): Faq[] => page.faqs.map((f) => (typeof f === 'string' ? FAQ[f] : f))

/** Service, sector and location pages share this layout. `section` is the breadcrumb parent, if any. */
export default function LandingPage({ page, section }: { page: Landing; section?: { name: string } }) {
  const faqs = faqsOf(page)
  const projects = page.projects.map(getProject).filter((p): p is Project => !!p)
  const articles = publishedArticles(page.articles)
  const work = page.service ? workHref(page.service, 'all') : page.sector ? workHref('all', page.sector) : '/work'

  // There are no /services or /sectors index pages, so the schema trail is Home → this page
  const nodes: object[] = [
    breadcrumbLd([{ name: page.label, path: page.path }]),
    ...(page.service && page.serviceType
      ? [serviceLd({ name: page.label, serviceType: page.serviceType, description: page.description, path: page.path })]
      : []),
    ...(faqs.length ? [faqLd(faqs)] : []),
  ]

  return (
    <>
      <JsonLd nodes={nodes} />
      <div className="page-hero-wrap">
        <div className="page-hero page-hero--long">
          <div>
            <div role="navigation" aria-label="Breadcrumb" className="breadcrumb">
              <Link href="/" className="breadcrumb-link">{SITE.name}</Link>
              <span className="sep" aria-hidden="true">/</span>
              {section && <><span>{section.name}</span><span className="sep" aria-hidden="true">/</span></>}
              <span className="current" aria-current="page">{page.label}</span>
            </div>
            <h1><AccentTitle text={page.h1} /></h1>
          </div>
          <div className="page-hero-side">
            <p className="lede">{page.lede}</p>
            <div className="cta-actions">
              <Link href="/contact" className="btn-primary">{CTA.primary}</Link>
              <a href={LINKS.whatsapp} {...EXTERNAL} className="btn-whatsapp">{CTA.whatsapp} ↗</a>
            </div>
          </div>
        </div>
      </div>

      <section className="ash-section landing-body">
        <div className="ash-wrap">
          <div className="prose">
            <Blocks blocks={page.body} />
          </div>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="landing-related" aria-labelledby="related-work">
          <div className="ash-wrap landing-related-head">
            <h2 id="related-work" className="ash-eyebrow muted"><span className="dash" />Related brand stories</h2>
            <Link href={work} className="landing-more">
              {page.service || page.sector ? `All ${page.label.toLowerCase()} work` : 'All brand stories'} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="selected-grid">
            {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
        </section>
      )}

      {articles.length > 0 && (
        <section className="ash-wrap landing-reading" aria-labelledby="further-reading">
          <h2 id="further-reading" className="ash-eyebrow muted"><span className="dash" />From the journal</h2>
          <ul className="reading-list">
            {articles.map((a) => (
              <li key={a.slug}>
                <Link href={`/journal/${a.slug}`}>{a.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="ash-section landing-faq" aria-labelledby="faq-heading">
          <div className="ash-wrap faq-wrap">
            <div>
              <h2 id="faq-heading" className="faq-title">Questions, <em>answered</em>.</h2>
              <p className="faq-more"><Link href="/faq">See all questions</Link></p>
            </div>
            <FaqList faqs={faqs} />
          </div>
        </section>
      )}

      <CtaBand />
    </>
  )
}
