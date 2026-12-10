import { DELHI_NCR } from '@/content/landing/delhi-ncr'
import LandingPage from '@/components/pages/LandingPage'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta(DELHI_NCR)

export default function Page() {
  return <LandingPage page={DELHI_NCR} />
}
