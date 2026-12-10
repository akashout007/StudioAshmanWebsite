import { notFound } from 'next/navigation'
import { SERVICE_PAGES } from '@/content/landing/services'
import LandingPage from '@/components/pages/LandingPage'
import { pageMeta } from '@/lib/seo'

interface Props {
  params: Promise<{ slug: string }>
}

const bySlug = (slug: string) => SERVICE_PAGES.find((p) => p.path === `/services/${slug}`)

export const dynamicParams = false

export function generateStaticParams() {
  return SERVICE_PAGES.map((p) => ({ slug: p.path.replace('/services/', '') }))
}

export async function generateMetadata({ params }: Props) {
  const page = bySlug((await params).slug)
  return page ? pageMeta(page) : {}
}

export default async function Page({ params }: Props) {
  const page = bySlug((await params).slug)
  if (!page) notFound()
  return <LandingPage page={page} section={{ name: 'Services' }} />
}
