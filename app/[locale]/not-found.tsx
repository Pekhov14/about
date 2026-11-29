import type {Metadata} from 'next'
import {NotFoundPage} from '@/components/pages/NotFoundPage'
import {getDictionary} from '@/lib/i18n'
import {createMetadata} from '@/lib/seo'

const dictionary = getDictionary('en')

export const metadata: Metadata = {
  ...createMetadata({
    locale: 'en',
    title: dictionary.meta.notFound.title,
    description: dictionary.meta.notFound.description,
    path: '/',
  }),
  robots: {index: false, follow: false},
}

export default function NotFound() {
  return <NotFoundPage />
}
