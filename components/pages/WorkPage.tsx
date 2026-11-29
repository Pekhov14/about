'use client'

import {m} from 'framer-motion'
import {useI18n} from '@/components/I18nProvider'

export function WorkPage() {
  const {t} = useI18n()

  return (
    <>
      <main className="min-h-screen bg-[var(--site-bg)] text-[var(--site-text)] px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1 className="text-4xl font-bold leading-[0.95] tracking-[0.02em] sm:text-5xl md:text-6xl">
              {t.work.heading}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--site-muted)] sm:text-base">
              {t.work.subtitle}
            </p>
          </m.div>

          <div className="space-y-6">
            {t.work.jobs.map((job, jobIndex) => (
              <m.article
                key={job.company}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: jobIndex * 0.08 }}
                className="rounded-2xl border border-[var(--site-border)] bg-[var(--site-panel)] p-6 sm:p-8 shadow-sm"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <h2 className="text-2xl font-bold tracking-[-0.03em] text-[var(--site-text)]">{job.company}</h2>
                  <div className="text-sm text-[var(--site-muted)] sm:text-right sm:whitespace-nowrap">{job.date}</div>
                </div>

                <div className="mt-5 space-y-6">
                  <div>
                    <div className="text-lg font-semibold text-[var(--site-text)]">{job.title}</div>
                    <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[var(--site-muted)] sm:text-base">
                      {job.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {job.technologies.map((tech, techIndex) => (
                        <span
                          key={`${tech}-${techIndex}`}
                          className="inline-flex items-center rounded-full border border-[var(--site-border)] bg-[var(--site-card)] px-3 py-1 text-xs font-medium text-[var(--site-text)] sm:text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </m.article>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
