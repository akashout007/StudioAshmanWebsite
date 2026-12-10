import ContactPage from '@/components/pages/ContactPage'
import JsonLd from '@/components/JsonLd'
import { PAGES } from '@/content/pages'
import { breadcrumbLd } from '@/lib/schema'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta(PAGES.contact)

export default function Page() {
  return (
    <>
      <JsonLd nodes={[breadcrumbLd([{ name: 'Contact', path: '/contact' }])]} />
      <ContactPage />
    </>
  )
}
