import type { MetadataRoute } from 'next'
import {defaultLocale, localePath, locales} from '@/lib/i18n'
import { siteUrl } from '@/lib/seo'

// The demo post from /posts/test-post is intentionally left out (see review.md, 1.8).
const routes = [
  {path: '/', changeFrequency: 'weekly' as const, priority: 1},
  {path: '/work', changeFrequency: 'monthly' as const, priority: 0.8},
  {path: '/cv', changeFrequency: 'monthly' as const, priority: 0.8},
  {path: '/faq', changeFrequency: 'monthly' as const, priority: 0.8},
  {path: '/open-source', changeFrequency: 'monthly' as const, priority: 0.8},
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return locales.flatMap((locale) =>
    routes.map((route) => {
      const languages: Record<string, string> = {}
      for (const item of locales) {
        languages[item] = new URL(localePath(item, route.path), siteUrl).toString()
      }
      languages['x-default'] = new URL(localePath(defaultLocale, route.path), siteUrl).toString()

      return {
        url: new URL(localePath(locale, route.path), siteUrl).toString(),
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: {languages},
      }
    }),
  )
}
