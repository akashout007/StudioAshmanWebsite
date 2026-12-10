import { readFileSync } from 'node:fs'

// Project images moved to descriptive filenames; the old URLs (indexed by image search) redirect.
const imageRenames = JSON.parse(readFileSync(new URL('./data/image-renames.json', import.meta.url), 'utf8'))

const legacySections = [
  { section: 'work', destination: '/work' },
  { section: 'studio', destination: '/studio' },
  { section: 'contact', destination: '/contact' },
  { section: 'services', destination: '/#what-we-do' },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ['image/webp'] },
  async redirects() {
    return [
      { source: '/work/sikka-kaamya-greens', destination: '/work/kaamya-greens', permanent: true },
      ...Object.entries(imageRenames).map(([source, destination]) => ({ source, destination, permanent: true })),
      ...legacySections.map(({ section, destination }) => ({
        source: '/',
        has: [{ type: 'query', key: 'section', value: section }],
        destination,
        permanent: true,
      })),
    ]
  },
}
export default nextConfig
