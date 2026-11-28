import {faqJsonLd} from '@/lib/faq'
import type {Locale} from '@/lib/i18n'

export function FaqJsonLd({locale}: {locale: Locale}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(faqJsonLd(locale)).replace(/</g, '\\u003c'),
      }}
    />
  )
}
