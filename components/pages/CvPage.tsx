'use client'

import Image from 'next/image'
import {DownloadCv} from '@/components/sections/cv/DownloadCv'
import {useI18n} from '@/components/I18nProvider'

export function CvPage() {
  const {t} = useI18n()
  const cv = t.cv

  return (
    <main className="min-h-screen bg-[var(--site-bg)] px-4 py-16 text-[var(--site-text)] sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex flex-col items-center text-center">
          <h1 className="text-4xl font-bold leading-[0.95] tracking-[0.02em] sm:text-5xl md:text-6xl">
            {cv.heading}
          </h1>
          <div className="mt-6">
            <DownloadCv />
          </div>
        </div>

        <div
          id="cv-container"
          className="mx-auto grid max-w-4xl grid-cols-1 gap-8 rounded-2xl border border-[var(--site-border)] bg-[var(--site-panel)] p-6 shadow-sm sm:p-8 md:grid-cols-2"
        >
          <div className="col-span-1">
            <div className="mb-8 text-center">
              <div className="inline-block">
                <Image
                  src="/assets/img/pekhov_anton.jpeg"
                  alt={cv.photoAlt}
                  width={100}
                  height={100}
                  className="mx-auto mb-4 h-24 w-24 rounded-full border-4 border-[var(--site-border)] object-cover object-center"
                />
              </div>
              <h2 className="text-2xl font-bold text-[var(--site-text)]">Anthony Pekhov</h2>
              <p className="text-[var(--site-muted)]">{cv.role}</p>
            </div>

            <div>
              <h3 className="mb-2 text-xl font-semibold text-[var(--site-text)]">{cv.contacts}</h3>
              <p className="text-[var(--site-muted)]">
                <a href="https://t.me/Anthony_1654" className="text-[var(--site-text)] hover:text-[var(--site-accent)] transition-colors">{cv.telegram}</a> @Anthony_1654
              </p>
              <p className="text-[var(--site-muted)]">
                <a href="https://anton-pekhov.vercel.app/" className="text-[var(--site-text)] hover:text-[var(--site-accent)] transition-colors">{cv.mySite}</a> anton-pekhov.vercel.app
              </p>
            </div>

            <div className="mt-8">
              <h3 className="mb-2 text-xl font-semibold text-[var(--site-text)]">{cv.languages}</h3>
              <ul className="list-inside list-disc space-y-1 text-[var(--site-muted)]">
                <li>{cv.languageNames.en} ({cv.englishNote})</li>
                <li>{cv.languageNames.uk}</li>
                <li>{cv.languageNames.ru}</li>
              </ul>
            </div>

            <div className="mt-8">
              <h3 className="mb-2 text-xl font-semibold text-[var(--site-text)]">{cv.toolbox}</h3>
              <ul className="list-inside list-disc space-y-1 text-sm text-[var(--site-muted)]">
                {cv.toolboxItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h3 className="mb-2 text-xl font-semibold text-[var(--site-text)]">{cv.education}</h3>
              <div className="mb-4">
                <h4 className="text-lg font-medium text-[var(--site-text)]">{cv.university}</h4>
                <p className="text-[var(--site-muted)]">{cv.degree}</p>
                <span className="text-sm text-[var(--site-muted)]">{cv.years}</span>
              </div>
            </div>
          </div>

          <div className="col-span-1">
            <div>
              <h3 className="mb-4 text-xl font-semibold text-[var(--site-text)]">{cv.workExperience}</h3>

              <div className="mb-5">
                <h4 className="text-lg font-medium text-[var(--site-text)]">👨‍💻 {cv.freelance}</h4>
                <p className="text-sm text-[var(--site-muted)]">{cv.now}</p>
              </div>

              {cv.jobs.map((job) => (
                <div key={job.company} className="mb-5">
                  <h4 className="text-lg font-medium text-[var(--site-text)]">👨‍💻 {job.company}</h4>
                  <p className="text-[var(--site-muted)]">{job.roleDate}</p>
                  <p className="mt-1 text-[var(--site-muted)]">{job.summary}</p>
                  <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-[var(--site-muted)]">
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
