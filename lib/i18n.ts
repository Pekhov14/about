import en from '@/locales/en.json'
import ru from '@/locales/ru.json'
import uk from '@/locales/uk.json'

export type Locale = 'en' | 'ru' | 'uk'

export const locales: Locale[] = ['en', 'ru', 'uk']
export const defaultLocale: Locale = 'en'

type Widen<T> =
  T extends string ? string :
  T extends number ? number :
  T extends boolean ? boolean :
  T extends null ? null :
  T extends readonly (infer U)[] ? Widen<U>[] :
  { [K in keyof T]: Widen<T[K]> }

export type Dictionary = Widen<typeof en>

const dictionaries: Record<Locale, Dictionary> = {
  en: en as Dictionary,
  ru: ru as unknown as Dictionary,
  uk: uk as unknown as Dictionary,
}

export const localeTags: Record<Locale, string> = {
  en: 'en-US',
  ru: 'ru-RU',
  uk: 'uk-UA',
}

export function isLocale(value: string | undefined | null): value is Locale {
  return value === 'en' || value === 'ru' || value === 'uk'
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}

/** Build a locale-aware URL. English stays at the root (no /en prefix). */
export function localePath(locale: Locale, path = '/'): string {
  const normalized = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`
  if (locale === defaultLocale) return normalized || '/'
  return `/${locale}${normalized}`
}

/** Remove a leading /ru or /uk segment, leaving an unlocalized path. */
export function stripLocale(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean)
  if (segments.length && isLocale(segments[0])) {
    const rest = segments.slice(1).join('/')
    return rest ? `/${rest}` : '/'
  }
  return pathname || '/'
}

export function localeFromPath(pathname: string): Locale {
  const first = pathname.split('/').filter(Boolean)[0]
  return isLocale(first) ? first : defaultLocale
}

function parseDate(value: string | Date): Date {
  if (value instanceof Date) return value
  const normalized = value.replace(/([A-Za-z]+) (\d{1,2}) (\d{4})/, '$1 $2, $3')
  return new Date(normalized)
}

export function formatLocaleDate(
  value: string | Date,
  locale: Locale,
  options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short',
  },
): string {
  const date = parseDate(value)
  if (Number.isNaN(date.getTime())) return String(value)
  return new Intl.DateTimeFormat(localeTags[locale], options).format(date)
}
