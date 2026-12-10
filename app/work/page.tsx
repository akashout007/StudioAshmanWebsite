import { pageMeta } from '@/lib/seo'
import WorkPage from '@/components/pages/WorkPage'
import JsonLd from '@/components/JsonLd'
import { PAGES } from '@/content/pages'
import { breadcrumbLd } from '@/lib/schema'

export const metadata = pageMeta(PAGES.work)

// The page is static, so its HTML lists every story. When the URL carries filters, hide the results
// before first paint and let WorkPage reveal them once filtered, so the grid never visibly collapses.
const HIDE_UNTIL_FILTERED =
  "if(/[?&](service|sector)=/.test(location.search))document.documentElement.classList.add('work-filtering')"

export default function Page() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: HIDE_UNTIL_FILTERED }} />
      <JsonLd nodes={[breadcrumbLd([{ name: 'Brand stories', path: '/work' }])]} />
      <WorkPage />
    </>
  )
}
