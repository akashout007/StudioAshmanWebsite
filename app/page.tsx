import HomePage from '@/components/pages/HomePage'
import { PAGES } from '@/content/pages'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta(PAGES.home)

export default function Page() {
  return <HomePage />
}
