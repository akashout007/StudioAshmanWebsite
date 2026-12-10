// Long-form copy (service, sector and location pages, the FAQ and the journal) is written as a list of
// blocks. Text may hold inline links as [anchor text](/path) or [anchor text](https://…), and **bold**.
// External links open in a new tab with rel="noopener noreferrer"; internal ones stay in the tab.

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string; id?: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }

export const p = (text: string): Block => ({ type: 'p', text })
export const h2 = (text: string, id?: string): Block => ({ type: 'h2', text, id })
export const h3 = (text: string): Block => ({ type: 'h3', text })
export const ul = (items: string[]): Block => ({ type: 'ul', items })
export const ol = (items: string[]): Block => ({ type: 'ol', items })

export type Faq = { q: string; a: string }

/** "What wayfinding means" → "what-wayfinding-means" */
export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** The words a reader actually reads: link targets and markup are dropped. */
export const plainText = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '')

export function blockText(b: Block) {
  return b.type === 'ul' || b.type === 'ol' ? b.items.join(' ') : b.text
}

export const wordCount = (blocks: Block[]) =>
  blocks.map((b) => plainText(blockText(b))).join(' ').split(/\s+/).filter(Boolean).length

/** Minutes at 200 words a minute, never less than one. */
export const readingTime = (blocks: Block[]) => Math.max(1, Math.round(wordCount(blocks) / 200))
