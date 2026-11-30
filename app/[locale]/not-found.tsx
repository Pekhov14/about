import type {Metadata} from 'next'
import {NotFoundPage} from '@/components/pages/NotFoundPage'
import {getDictionary, isLocale} from '@/lib/i18n'

type NotFoundParams = {params: Promise<{locale: string}>}

export async function generateMetadata({params}: NotFoundParams): Promise<Metadata> {
  const {locale} = await params
  const activeLocale = isLocale(locale) ? locale : 'en'
  const dictionary = getDictionary(activeLocale)

  return {
    title: dictionary.meta.notFound.title,
    description: dictionary.meta.notFound.description,
    robots: {index: false, follow: false},
  }
}

export default function NotFound() {
  return <NotFoundPage />
}
