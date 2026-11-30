import {JsonLd} from '@/components/JsonLd'
import {faqJsonLd} from '@/lib/faq'
import type {Locale} from '@/lib/i18n'

export function FaqJsonLd({locale}: {locale: Locale}) {
  return <JsonLd data={faqJsonLd(locale)} />
}
