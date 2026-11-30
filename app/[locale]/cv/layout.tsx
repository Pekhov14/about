import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import {BreadcrumbJsonLd} from '@/components/StructuredData'
import {getDictionary, isLocale} from '@/lib/i18n'
import {createPageMetadata} from '@/lib/seo'

export async function generateMetadata({
  params,
}: {
  params: Promise<{locale: string}>
}): Promise<Metadata> {
  const {locale} = await params
  return createPageMetadata(isLocale(locale) ? locale : 'en', 'cv')
}

export default async function CvLayout({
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
        items={[{name: getDictionary(activeLocale).nav.resume, path: '/cv'}]}
      />
      {children}
    </>
  )
}
