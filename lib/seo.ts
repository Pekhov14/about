import type { Metadata } from 'next'

const configuredUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'https://anton-pekhov.vercel.app')

export const siteUrl = `${new URL(configuredUrl).origin}/`
export const siteName = 'Anthony Pekhov'
export const defaultOgImage = '/assets/img/og-card.png'
export const ogImageSize = { width: 1733, height: 907 }

type CreateMetadataOptions = {
  title: string
  description: string
  path?: string
  image?: string
  imageAlt?: string
}

export function createMetadata({
  title,
  description,
  path = '/',
  image = defaultOgImage,
  imageAlt = 'Anthony Pekhov — backend developer',
}: CreateMetadataOptions): Metadata {
  const canonicalPath = path.startsWith('/') ? path : `/${path}`
  const pageUrl = new URL(canonicalPath, siteUrl).toString()
  const imageUrl = new URL(image, siteUrl).toString()

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName,
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: imageUrl,
          secureUrl: imageUrl,
          ...ogImageSize,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@anthony_pekhov',
      creator: '@anthony_pekhov',
      title,
      description,
      images: [{ url: imageUrl, alt: imageAlt }],
    },
  }
}
