import type { ReactNode } from 'react'
import Link from 'next/link'
import { slugify, type Block } from '@/lib/content'
import { EXTERNAL } from '@/lib/site'

const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Text with [links](/path) and **bold**. External links open in a new tab and say so to screen readers. */
export function Inline({ text }: { text: string }) {
  const out: ReactNode[] = []
  let last = 0
  const re = new RegExp(TOKEN.source, 'g')
  for (let m = re.exec(text); m; m = re.exec(text)) {
    const at = m.index
    if (at > last) out.push(text.slice(last, at))
    const key = out.length
    if (m[1] !== undefined) {
      out.push(<strong key={key}><Inline text={m[1]} /></strong>)
    } else if (/^https?:/.test(m[3])) {
      out.push(
        <a key={key} href={m[3]} {...EXTERNAL}>
          {m[2]}<span className="sr-only"> (opens in a new tab)</span>
        </a>,
      )
    } else {
      out.push(<Link key={key} href={m[3]}>{m[2]}</Link>)
    }
    last = at + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return <>{out}</>
}

/** H2s get ids from their text, so a table of contents can link to them. */
export const headingId = (b: Extract<Block, { type: 'h2' }>) => b.id ?? slugify(b.text)

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'h2': return <h2 key={i} id={headingId(b)}>{b.text}</h2>
          case 'h3': return <h3 key={i}>{b.text}</h3>
          case 'p': return <p key={i}><Inline text={b.text} /></p>
          case 'ul': return <ul key={i}>{b.items.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ul>
          case 'ol': return <ol key={i}>{b.items.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ol>
        }
      })}
    </>
  )
}
