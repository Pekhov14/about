import './globals.css'
import type {Metadata} from 'next'
import {headers} from 'next/headers'
import {GlobalNotFoundPage} from '@/components/pages/GlobalNotFoundPage'
import {ThemeScript} from '@/components/ThemeScript'
import {almarai, cyrillic} from '@/lib/font'
import {getDictionary, isLocale, type Locale} from '@/lib/i18n'

async function requestLocale(): Promise<Locale> {
  const value = (await headers()).get('x-site-locale')
  return isLocale(value) ? value : 'en'
}

export async function generateMetadata(): Promise<Metadata> {
  const dictionary = getDictionary(await requestLocale())

  return {
    title: dictionary.meta.notFound.title,
    description: dictionary.meta.notFound.description,
    robots: {index: false, follow: false},
  }
}

export default async function GlobalNotFound() {
  const locale = await requestLocale()

  return (
    <html lang={locale} className={`${almarai.variable} ${cyrillic.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--site-bg)] text-[var(--site-text)] antialiased">
        <ThemeScript />
        <GlobalNotFoundPage />
        <link rel="preconnect" href="https://va.vercel-scripts.com" />
        <link rel="apple-touch-icon" sizes="180x180" href="/assets/img/apple-touch-icon.png" />
        <link rel="msapplication-TileImage" href="/assets/img/apple-touch-icon.png" />
      </body>
    </html>
  )
}
