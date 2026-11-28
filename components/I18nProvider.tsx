'use client'

import {createContext, useContext, useEffect, useMemo} from 'react'
import {usePathname, useRouter} from 'next/navigation'
import {
  getDictionary,
  localePath,
  stripLocale,
  type Dictionary,
  type Locale,
} from '@/lib/i18n'

type I18nContextValue = {
  locale: Locale
  t: Dictionary
  localizedHref: (path: string) => string
  switchLocale: (next: Locale) => void
}

const I18nContext = createContext<I18nContextValue | null>(null)

export function I18nProvider({locale, children}: {locale: Locale; children: React.ReactNode}) {
  const router = useRouter()
  const pathname = usePathname() || '/'

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const value = useMemo<I18nContextValue>(() => ({
    locale,
    t: getDictionary(locale),
    localizedHref: (path) => localePath(locale, path),
    switchLocale: (next) => {
      if (next === locale) return
      router.push(localePath(next, stripLocale(pathname)))
    },
  }), [locale, pathname, router])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n must be used within I18nProvider')
  }
  return context
}
