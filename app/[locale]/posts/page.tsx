import type {Metadata} from 'next'
import {PostsPage} from '@/components/pages/PostsPage'
import {isLocale} from '@/lib/i18n'
import {createPageMetadata} from '@/lib/seo'

export async function generateMetadata({
  params,
}: {
  params: Promise<{locale: string}>
}): Promise<Metadata> {
  const {locale} = await params
  return createPageMetadata(isLocale(locale) ? locale : 'en', 'posts')
}

export default async function Posts({
  params,
}: {
  params: Promise<{locale: string}>
}) {
  const {locale} = await params
  return <PostsPage locale={isLocale(locale) ? locale : 'en'} />
}
