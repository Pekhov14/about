import {getDictionary, localePath, localeTags, type Locale} from '@/lib/i18n'
import {siteUrl} from '@/lib/seo'

const socialProfiles = [
  'https://github.com/Pekhov14',
  'https://www.linkedin.com/in/anton-pekhov/',
  'https://t.me/anthony_1654',
]

function absoluteUrl(locale: Locale, path = '/'): string {
  return new URL(localePath(locale, path), siteUrl).toString()
}

export function personJsonLd(locale: Locale) {
  const dictionary = getDictionary(locale)
  const homeUrl = absoluteUrl(locale)

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${homeUrl}#person`,
    name: dictionary.home.hero.name,
    url: homeUrl,
    jobTitle: dictionary.role,
    description: dictionary.meta.home.description,
    sameAs: [...socialProfiles, siteUrl],
  }
}

export function breadcrumbJsonLd(
  locale: Locale,
  items: Array<{name: string; path: string}>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(locale, item.path),
    })),
  }
}

export function blogPostingJsonLd(locale: Locale, slug: string) {
  const dictionary = getDictionary(locale)
  const post = dictionary.posts.post
  const postUrl = absoluteUrl(locale, `/posts/${slug}`)

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${postUrl}#article`,
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: personJsonLd(locale),
    publisher: personJsonLd(locale),
    mainEntityOfPage: postUrl,
    url: postUrl,
    inLanguage: localeTags[locale],
    keywords: post.tags.join(', '),
  }
}
