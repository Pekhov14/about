import type {Metadata} from 'next'
import {PostPage} from '@/components/pages/PostPage'
import {getDictionary, isLocale} from '@/lib/i18n'
import {createMetadata} from '@/lib/seo'

type Params = Promise<{locale: string; slug: string}>

export async function generateMetadata({params}: {params: Params}): Promise<Metadata> {
  const {locale, slug} = await params
  const activeLocale = isLocale(locale) ? locale : 'en'
  const dictionary = getDictionary(activeLocale)
  const post = slug === 'test-post' ? dictionary.posts.post : null

  return createMetadata({
    locale: activeLocale,
    title: post ? `${post.title} ${dictionary.meta.post.titleSuffix}` : dictionary.meta.post.notFoundTitle,
    description: post ? post.description : dictionary.meta.post.notFoundDescription,
    path: `/posts/${slug}`,
  })
}

export default async function Post({params}: {params: Params}) {
  const {locale, slug} = await params
  return <PostPage locale={isLocale(locale) ? locale : 'en'} slug={slug} />
}
