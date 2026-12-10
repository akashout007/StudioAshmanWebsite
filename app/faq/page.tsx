import Link from 'next/link'
import { ALL_FAQS } from '@/content/faq'
import { PAGES } from '@/content/pages'
import { SITE } from '@/lib/site'
import { breadcrumbLd, faqLd } from '@/lib/schema'
import { pageMeta } from '@/lib/seo'
import JsonLd from '@/components/JsonLd'
import FaqList from '@/components/content/FaqList'
import { CtaBand } from '@/components/sections'

export const metadata = pageMeta(PAGES.faq)

export default function FaqPage() {
  return (
    <>
      <JsonLd nodes={[breadcrumbLd([{ name: 'FAQ', path: '/faq' }]), faqLd(ALL_FAQS)]} />
      <div className="page-hero-wrap">
        <div className="page-hero page-hero--long">
          <div>
            <div role="navigation" aria-label="Breadcrumb" className="breadcrumb">
              <Link href="/" className="breadcrumb-link">{SITE.name}</Link>
              <span className="sep" aria-hidden="true">/</span>
              <span className="current" aria-current="page">FAQ</span>
            </div>
            <h1>Wayfinding and signage, <em>answered</em>.</h1>
          </div>
          <p className="lede">
            What wayfinding is, how we work, and what to expect when you start a project with us.
          </p>
        </div>
      </div>

      <section className="ash-section faq-page-body">
        <div className="ash-wrap">
          <div className="faq-page-list">
            <FaqList faqs={ALL_FAQS} headingLevel="h2" />
          </div>
        </div>
      </section>

      <CtaBand title={<>Still have a <em>question</em>?</>} />
    </>
  )
}
