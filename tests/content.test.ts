import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PROJECTS, getProject, projectTitle } from '@/data/projects'
import { PAGES } from '@/content/pages'
import { ALL_FAQS, FAQ } from '@/content/faq'
import { SERVICE_PAGES } from '@/content/landing/services'
import { SECTOR_PAGES } from '@/content/landing/sectors'
import { DELHI_NCR } from '@/content/landing/delhi-ncr'
import { ARTICLES, JOURNAL_TITLE_SUFFIX, PUBLISHED } from '@/content/journal'
import { HINDI_ARTICLES } from '@/content/journal/hindi'
import { blockText, wordCount, type Block } from '@/lib/content'
import { withBrand } from '@/lib/seo'

const LANDINGS = [...SERVICE_PAGES, ...SECTOR_PAGES, DELHI_NCR]
// Article 1's description was supplied word for word in the brief (163 characters); kept as approved
const APPROVED_DESCRIPTIONS = new Set(['what-is-wayfinding'])

const ROUTES = new Set([
  ...Object.values(PAGES).map((p) => p.path),
  ...LANDINGS.map((p) => p.path),
  ...PROJECTS.map((p) => `/work/${p.slug}`),
  ...PUBLISHED.map((a) => `/journal/${a.slug}`),
])
const DRAFT_PATHS = new Set(ARTICLES.filter((a) => a.draft).map((a) => `/journal/${a.slug}`))

const linksIn = (text: string) => [...text.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1])
const blockLinks = (blocks: Block[]) => blocks.flatMap((b) => linksIn(blockText(b)))
const routeOf = (href: string) => href.split(/[?#]/)[0] || '/'

test('service, sector and location pages follow the brief', () => {
  assert.equal(SERVICE_PAGES.length, 4)
  assert.equal(SECTOR_PAGES.length, 4)
  for (const page of LANDINGS) {
    const words = wordCount(page.body)
    assert.ok(words >= 600 && words <= 900, `${page.path}: ${words} words`)
    assert.ok(page.faqs.length >= 4 && page.faqs.length <= 6, `${page.path}: ${page.faqs.length} FAQs`)
    assert.ok(page.projects.length >= 2 && page.projects.length <= 4, `${page.path}: ${page.projects.length} projects`)
    for (const slug of page.projects) assert.ok(getProject(slug), `${page.path}: unknown project ${slug}`)
    for (const f of page.faqs) if (typeof f === 'string') assert.ok(FAQ[f], `${page.path}: unknown FAQ ${f}`)
    assert.ok(blockLinks(page.body).includes('/contact'), `${page.path}: no link to /contact`)
    assert.ok(page.body.every((b) => b.type !== 'h2' || !b.text.includes('*')), page.path)
  }
})

test('every page has a unique title (≤60) and description (140–155)', () => {
  const metas = [
    ...Object.values(PAGES),
    ...LANDINGS,
    ...PROJECTS.map((p) => ({ path: `/work/${p.slug}`, title: withBrand(projectTitle(p)), description: p.seoDescription })),
    ...ARTICLES.map((a) => ({ path: `/journal/${a.slug}`, title: withBrand(a.seoTitle ?? a.title, JOURNAL_TITLE_SUFFIX), description: a.description })),
  ]
  for (const m of metas) {
    assert.ok(m.title.length <= 60, `${m.path}: title ${m.title.length}`)
    const slug = m.path.replace('/journal/', '')
    if (!APPROVED_DESCRIPTIONS.has(slug)) {
      assert.ok(m.description.length >= 140 && m.description.length <= 155, `${m.path}: description ${m.description.length}`)
    }
  }
  assert.equal(new Set(metas.map((m) => m.title)).size, metas.length, 'duplicate title')
  assert.equal(new Set(metas.map((m) => m.description)).size, metas.length, 'duplicate description')
})

test('internal links resolve, and nothing live links to a draft', () => {
  const live: [string, string[]][] = [
    ...LANDINGS.map((p): [string, string[]] => [p.path, [...blockLinks(p.body), ...ALL_FAQS.flatMap((f) => linksIn(f.a))]]),
    ...PUBLISHED.map((a): [string, string[]] => [a.slug, blockLinks(a.body)]),
  ]
  const drafts: [string, string[]][] = ARTICLES.filter((a) => a.draft).map((a) => [a.slug, blockLinks(a.body)])
  for (const [where, links] of [...live, ...drafts]) {
    for (const href of links.filter((h) => h.startsWith('/'))) {
      assert.ok(!DRAFT_PATHS.has(routeOf(href)), `${where} links to draft ${href}`)
      assert.ok(ROUTES.has(routeOf(href)) || routeOf(href) === '/studio', `${where}: broken link ${href}`)
    }
  }
})

test('articles: only the first is live; drafts are 1,000–1,500 words', () => {
  assert.deepEqual(PUBLISHED.map((a) => a.slug), ['what-is-wayfinding'])
  assert.equal(ARTICLES.length, 8)
  for (const a of ARTICLES.filter((x) => x.draft)) {
    const words = wordCount(a.body)
    assert.ok(words >= 1000 && words <= 1500, `${a.slug}: ${words} words`)
  }
  for (const a of ARTICLES) for (const p of a.projects) assert.ok(getProject(p), `${a.slug}: unknown project ${p}`)
})

test('the Hindi article is a draft with no machine-translated body', () => {
  for (const hi of HINDI_ARTICLES) {
    assert.equal(hi.draft, true)
    assert.equal(hi.body.length, 0)
  }
})

test('the FAQ holds the 12 approved questions', () => {
  assert.equal(ALL_FAQS.length, 12)
})
