import StudioPage from '@/components/pages/StudioPage'
import JsonLd from '@/components/JsonLd'
import { PAGES } from '@/content/pages'
import { breadcrumbLd } from '@/lib/schema'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta(PAGES.studio)

export default function Page() {
  return (
    <>
      <JsonLd nodes={[breadcrumbLd([{ name: 'Studio', path: '/studio' }])]} />
      <StudioPage />
    </>
  )
}
