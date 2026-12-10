import { notFound } from 'next/navigation'
import { SECTOR_PAGES } from '@/content/landing/sectors'
import LandingPage from '@/components/pages/LandingPage'
import { pageMeta } from '@/lib/seo'

interface Props {
  params: Promise<{ slug: string }>
}

const bySlug = (slug: string) => SECTOR_PAGES.find((p) => p.path === `/sectors/${slug}`)

export const dynamicParams = false

export function generateStaticParams() {
  return SECTOR_PAGES.map((p) => ({ slug: p.path.replace('/sectors/', '') }))
}

export async function generateMetadata({ params }: Props) {
  const page = bySlug((await params).slug)
  return page ? pageMeta(page) : {}
}

export default async function Page({ params }: Props) {
  const page = bySlug((await params).slug)
  if (!page) notFound()
  return <LandingPage page={page} section={{ name: 'Sectors' }} />
}
