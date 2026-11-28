import {getDictionary, type Locale} from '@/lib/i18n'

export function faqJsonLd(locale: Locale) {
  const categories = getDictionary(locale).faq.categories

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: categories.flatMap((category) =>
      category.questions.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    ),
  }
}
