import '../globals.css'
import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import {RootShell} from '@/components/RootShell'
import {ThemeScript} from '@/components/ThemeScript'
import {almarai, cyrillic} from '@/lib/font'
import {isLocale, locales, type Locale} from '@/lib/i18n'
import {createPageMetadata} from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((locale) => ({locale}))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{locale: string}>
}): Promise<Metadata> {
  const {locale} = await params
  return createPageMetadata(isLocale(locale) ? locale : 'en', 'home')
}

export default async function LocalizedRootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{locale: string}>
}) {
  const {locale} = await params
  if (!isLocale(locale)) notFound()

  return (
    <html lang={locale} className={`${almarai.variable} ${cyrillic.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--site-bg)] text-[var(--site-text)] antialiased">
        <ThemeScript />
        <RootShell locale={locale as Locale}>{children}</RootShell>
        <link rel="preconnect" href="https://va.vercel-scripts.com" />
        <link rel="apple-touch-icon" sizes="180x180" href="/assets/img/apple-touch-icon.png" />
        <link rel="msapplication-TileImage" href="/assets/img/apple-touch-icon.png" />
      </body>
    </html>
  )
}
