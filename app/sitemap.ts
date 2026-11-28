import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/seo'

// The demo post from /posts/test-post is intentionally left out (see review.md, 1.8).
const routes = [
    '/',
  '/work',
  '/cv',
  '/faq',
  '/open-source',
  // '/posts'
]

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route, index) => ({
    url: new URL(route, siteUrl).toString(),
    lastModified: new Date(),
    changeFrequency: index === 0 ? 'weekly' : 'monthly',
    priority: index === 0 ? 1 : 0.8,
  }))
}
