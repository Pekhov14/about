import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import {FaqJsonLd} from '@/components/FaqJsonLd'
import {BreadcrumbJsonLd} from '@/components/StructuredData'
import {getDictionary, isLocale} from '@/lib/i18n'
import {createPageMetadata} from '@/lib/seo'

export async function generateMetadata({
  params,
}: {
  params: Promise<{locale: string}>
}): Promise<Metadata> {
  const {locale} = await params
  return createPageMetadata(isLocale(locale) ? locale : 'en', 'faq')
}

export default async function FaqLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{locale: string}>
}) {
  const {locale} = await params
  const activeLocale = isLocale(locale) ? locale : 'en'

  return (
    <>
      <BreadcrumbJsonLd
        locale={activeLocale}
        items={[{name: getDictionary(activeLocale).nav.faq, path: '/faq'}]}
      />
      <FaqJsonLd locale={activeLocale} />
      {children}
    </>
  )
}
