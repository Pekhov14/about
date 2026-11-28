import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import {isLocale} from '@/lib/i18n'
import {createPageMetadata} from '@/lib/seo'

export async function generateMetadata({
  params,
}: {
  params: Promise<{locale: string}>
}): Promise<Metadata> {
  const {locale} = await params
  return createPageMetadata(isLocale(locale) ? locale : 'en', 'openSource')
}

export default function OpenSourceLayout({ children }: { children: ReactNode }) {
  return children
}
