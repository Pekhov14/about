'use client'

import {useState} from 'react'
import {m} from 'framer-motion'
import {Plus} from 'lucide-react'
import {useI18n} from '@/components/I18nProvider'
import type {Dictionary, Locale} from '@/lib/i18n'

function questionLabel(count: number, locale: Locale, faq: Dictionary['faq']): string {
  if (locale === 'en') return count === 1 ? faq.questionOne : faq.questionMany

  const mod10 = count % 10
  const mod100 = count % 100
  if (mod10 === 1 && mod100 !== 11) return faq.questionOne
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return faq.questionFew
  return faq.questionMany
}

export function FaqPage() {
  const {locale, t} = useI18n()
  const [openIndex, setOpenIndex] = useState<string | null>('0-0')

  return (
    <main className="min-h-screen bg-[var(--site-bg)] text-[var(--site-text)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-14 max-w-3xl"
        >
          <h1 className="text-4xl font-bold leading-[0.95] tracking-[0.02em] sm:text-5xl md:text-6xl">
            {t.faq.heading}
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--site-muted)] sm:text-base">
            {t.faq.subtitle}
          </p>
        </m.div>

        <div className="space-y-12">
          {t.faq.categories.map((category, categoryIndex) => (
            <m.section
              key={category.category}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: categoryIndex * 0.04 }}
              className="grid gap-4 border-t border-[var(--site-border)] pt-8 md:grid-cols-[220px_minmax(0,1fr)] md:gap-10"
            >
              <div>
                <p className="text-sm font-semibold tracking-[-0.01em] text-[var(--site-text)]">{category.category}</p>
                <p className="mt-1 text-sm text-[var(--site-muted)]">
                  {category.questions.length} {questionLabel(category.questions.length, locale, t.faq)}
                </p>
              </div>

              <div className="divide-y divide-[var(--site-border)] border-y border-[var(--site-border)]">
                {category.questions.map((item, qIndex) => {
                  const id = `${categoryIndex}-${qIndex}`
                  const answerId = `faq-answer-${id}`
                  const isOpen = openIndex === id

                  return (
                    <div key={id}>
                      <button
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? null : id)}
                        className="flex w-full items-start justify-between gap-6 py-5 text-left"
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                      >
                        <span className="text-base font-medium leading-7 text-[var(--site-text)] sm:text-lg">
                          {item.question}
                        </span>
                        <span
                          className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--site-border)] text-[var(--site-muted)] transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </button>

                      {/* All answers stay in the DOM so crawlers can see them. */}
                      <div id={answerId} hidden={!isOpen}>
                        <p className="max-w-3xl pb-6 text-sm leading-7 text-[var(--site-muted)] sm:text-base whitespace-pre-line">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </m.section>
          ))}
        </div>

        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-14 border-t border-[var(--site-border)] pt-8"
        >
          <p className="text-base font-medium text-[var(--site-text)]">{t.faq.footerTitle}</p>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--site-muted)] sm:text-base">
            {t.faq.footerText}
          </p>
        </m.div>
      </div>
    </main>
  )
}
