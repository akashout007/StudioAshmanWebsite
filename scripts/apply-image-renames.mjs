// Rewrites image paths in the source to the descriptive filenames in data/image-renames.json.
// Safe to run again: paths already renamed are left alone. Usage: node scripts/apply-image-renames.mjs
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const renames = JSON.parse(readFileSync(new URL('../data/image-renames.json', import.meta.url), 'utf8'))
const root = new URL('..', import.meta.url).pathname
const files = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f)
  return statSync(p).isDirectory() ? files(p) : /\.(tsx?|mjs|css)$/.test(f) ? [p] : []
})
let changed = 0
for (const file of ['app', 'components', 'content', 'data', 'lib'].flatMap((d) => files(join(root, d)))) {
  const before = readFileSync(file, 'utf8')
  // Match whole quoted paths only, so a rename can't hit part of a longer path
  const after = before.replace(/(['"`])(\/(?:projects|delhigrapher)\/[^'"`]+\.jpg)\1/g, (m, q, path) =>
    renames[path] ? `${q}${renames[path]}${q}` : m)
  if (after !== before) { writeFileSync(file, after); changed++ }
}
console.log(`${changed} files updated`)
