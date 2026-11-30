import type { Metadata } from 'next'
import {
  defaultLocale,
  getDictionary,
  localePath,
  locales,
  type Locale,
} from '@/lib/i18n'

// NEXT_PUBLIC_SITE_URL is the explicit production URL. On Vercel,
// VERCEL_PROJECT_PRODUCTION_URL is the stable production domain and is also
// set for preview deployments, so OG/canonical URLs never point at a
// throwaway deployment domain.
const configuredUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'https://anton-pekhov.vercel.app')

export const siteUrl = `${new URL(configuredUrl).origin}/`
export const siteName = 'Anthony Pekhov'
export const defaultOgImage = '/assets/img/og-card.png'
export const ogImageSize = { width: 1733, height: 907 }

type MetaPage = 'home' | 'work' | 'cv' | 'faq' | 'openSource' | 'posts'

const pagePaths: Record<MetaPage, string> = {
  home: '/',
  work: '/work',
  cv: '/cv',
  faq: '/faq',
  openSource: '/open-source',
  posts: '/posts',
}

type CreateMetadataOptions = {
  title: string
  description: string
  locale: Locale
  path?: string
  image?: string
  imageAlt?: string
}

export function createMetadata({
  title,
  description,
  locale,
  path = '/',
  image = defaultOgImage,
  imageAlt,
}: CreateMetadataOptions): Metadata {
  const dictionary = getDictionary(locale)
  const canonicalPath = localePath(locale, path)
  const canonicalUrl = new URL(canonicalPath, siteUrl).toString()
  const imageUrl = new URL(image, siteUrl).toString()

  const languages: Record<string, string> = {}
  for (const item of locales) {
    languages[item] = new URL(localePath(item, path), siteUrl).toString()
  }
  languages['x-default'] = new URL(localePath(defaultLocale, path), siteUrl).toString()

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: { canonical: canonicalPath, languages },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName,
      locale: dictionary.meta.ogLocale,
      type: 'website',
      images: [
        {
          url: imageUrl,
          secureUrl: imageUrl,
          ...ogImageSize,
          alt: imageAlt ?? dictionary.meta.home.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@anthony_pekhov',
      creator: '@anthony_pekhov',
      title,
      description,
      images: [{ url: imageUrl, alt: imageAlt ?? dictionary.meta.home.ogImageAlt }],
    },
  }
}

export function createPageMetadata(locale: Locale, page: MetaPage): Metadata {
  const meta = getDictionary(locale).meta[page]
  return createMetadata({
    locale,
    title: meta.title,
    description: meta.description,
    path: pagePaths[page],
  })
}
