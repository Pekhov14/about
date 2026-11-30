import type {Metadata} from 'next'
import {BreadcrumbJsonLd} from '@/components/StructuredData'
import {PostsPage} from '@/components/pages/PostsPage'
import {getDictionary, isLocale} from '@/lib/i18n'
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
  const activeLocale = isLocale(locale) ? locale : 'en'

  return (
    <>
      <BreadcrumbJsonLd
        locale={activeLocale}
        items={[{name: getDictionary(activeLocale).nav.posts, path: '/posts'}]}
      />
      <PostsPage locale={activeLocale} />
    </>
  )
}
