import { graph } from '@/lib/schema'

/** One JSON-LD script holding every node passed in. "<" is escaped so text can't close the script tag. */
export default function JsonLd({ nodes }: { nodes: object[] }) {
  const json = JSON.stringify(graph(...nodes)).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
