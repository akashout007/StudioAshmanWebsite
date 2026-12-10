import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { PROJECTS, projectTitle } from '@/data/projects'
import { PAGES } from '@/content/pages'
import { NAP } from '@/lib/site'
import { withBrand } from '@/lib/seo'

type Meta = { where: string; title: string; description: string }

const metas: Meta[] = [
  ...Object.entries(PAGES).map(([k, p]) => ({ where: k, title: p.title, description: p.description })),
  ...PROJECTS.map((p) => ({ where: p.slug, title: withBrand(projectTitle(p)), description: p.seoDescription })),
]

test('meta descriptions are 140–155 characters', () => {
  for (const m of metas) {
    assert.ok(m.description.length >= 140 && m.description.length <= 155, `${m.where}: ${m.description.length}`)
  }
})

test('titles and descriptions are unique', () => {
  assert.equal(new Set(metas.map((m) => m.title)).size, metas.length)
  assert.equal(new Set(metas.map((m) => m.description)).size, metas.length)
})

test('titles stay within 60 characters', () => {
  for (const m of metas) assert.ok(m.title.length <= 60, `${m.where}: ${m.title.length} "${m.title}"`)
})

test('the NAP matches the Google Business Profile string exactly', () => {
  assert.equal(NAP, 'Ashman Studio, Market No. 4, Chittaranjan Park, New Delhi 110019, India · +91 83830 27996')
})

test('every project image exists, has a descriptive filename and alt text naming the place', () => {
  for (const p of PROJECTS) {
    for (const img of [p.hero, ...p.images]) {
      assert.ok(existsSync(`public${img.src}`), img.src)
      assert.match(img.src, /^\/projects\/[a-z0-9-]+\/[a-z0-9-]+\.jpg$/, img.src)
      assert.ok(img.alt.includes(p.title), `${img.src}: "${img.alt}"`)
    }
  }
})

test('old image URLs redirect to files that exist', () => {
  const renames: Record<string, string> = JSON.parse(readFileSync('data/image-renames.json', 'utf8'))
  for (const to of Object.values(renames)) assert.ok(existsSync(`public${to}`), to)
})
