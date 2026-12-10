'use client'
import { useEffect, useId, useRef, useState } from 'react'
import type { Faq } from '@/lib/content'
import { Inline } from '@/components/content/Rich'

/**
 * Accordion: each question is a button with aria-expanded. Every answer is in the HTML from the
 * server; closed ones use hidden="until-found", so find-in-page (and search engines) still see them.
 */
export default function FaqList({ faqs, headingLevel = 'h3' }: { faqs: Faq[]; headingLevel?: 'h2' | 'h3' }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set())
  const base = useId()
  const Heading = headingLevel
  const listRef = useRef<HTMLUListElement>(null)
  const toggle = (i: number) =>
    setOpen((s) => {
      const next = new Set(s)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })

  // Find-in-page reveals a hidden="until-found" answer and fires "beforematch": open it to match
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const onMatch = (e: Event) => {
      const i = Number((e.target as HTMLElement).dataset.index)
      setOpen((s) => new Set(s).add(i))
    }
    list.addEventListener('beforematch', onMatch)
    return () => list.removeEventListener('beforematch', onMatch)
  }, [])

  return (
    <ul ref={listRef} className="faq-list">
      {faqs.map((f, i) => {
        const isOpen = open.has(i)
        return (
          <li key={f.q} className={`faq-item${isOpen ? ' is-open' : ''}`}>
            <Heading className="faq-q">
              <button
                type="button"
                id={`${base}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-a${i}`}
                onClick={() => toggle(i)}
              >
                <span>{f.q}</span>
                <span className="faq-icon" aria-hidden="true" />
              </button>
            </Heading>
            <div
              id={`${base}-a${i}`}
              className="faq-a"
              role="region"
              aria-labelledby={`${base}-q${i}`}
              hidden={isOpen ? undefined : ('until-found' as unknown as boolean)}
              data-index={i}
            >
              <p><Inline text={f.a} /></p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
