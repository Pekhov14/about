import {JsonLd} from '@/components/JsonLd'
import {getDictionary, isLocale, type Locale} from '@/lib/i18n'
import {
  blogPostingJsonLd,
  breadcrumbJsonLd,
  personJsonLd,
} from '@/lib/structured-data'

function normalizeLocale(locale: string): Locale {
  return isLocale(locale) ? locale : 'en'
}

type LocaleProps = {
  locale: string
}

export function PersonJsonLd({locale}: LocaleProps) {
  return <JsonLd data={personJsonLd(normalizeLocale(locale))} />
}

type BreadcrumbJsonLdProps = LocaleProps & {
  items: Array<{name: string; path: string}>
}

export function BreadcrumbJsonLd({locale, items}: BreadcrumbJsonLdProps) {
  const activeLocale = normalizeLocale(locale)

  return (
    <JsonLd
      data={breadcrumbJsonLd(activeLocale, [
        {name: getDictionary(activeLocale).home.hero.name, path: '/'},
        ...items,
      ])}
    />
  )
}

export function BlogPostingJsonLd({locale, slug}: LocaleProps & {slug: string}) {
  return <JsonLd data={blogPostingJsonLd(normalizeLocale(locale), slug)} />
}
