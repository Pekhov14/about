'use client'

import type React from 'react'
import {columns, projects} from '@/public/data/open-source'
import {GitPullRequest, GitMerge, XCircle, AlertCircle, Clock, CheckCircle, Calendar, ArrowUpRight} from 'lucide-react'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {useI18n} from '@/components/I18nProvider'
import {formatLocaleDate} from '@/lib/i18n'

const statusIconMap: Record<string, React.ReactNode> = {
  merged: <GitMerge className="w-3.5 h-3.5" />,
  closed: <XCircle className="w-3.5 h-3.5" />,
  open: <GitPullRequest className="w-3.5 h-3.5" />,
  draft: <AlertCircle className="w-3.5 h-3.5" />,
  pending: <Clock className="w-3.5 h-3.5" />,
  failed: <XCircle className="w-3.5 h-3.5" />,
  approved: <CheckCircle className="w-3.5 h-3.5" />,
}

const statusClassMap: Record<string, string> = {
  merged: "text-emerald-700 dark:text-emerald-300",
  closed: "text-rose-700 dark:text-rose-300",
  open: "text-amber-700 dark:text-amber-300",
  draft: "text-sky-700 dark:text-sky-300",
  pending: "text-amber-700 dark:text-amber-300",
  failed: "text-rose-700 dark:text-rose-300",
  approved: "text-emerald-700 dark:text-emerald-300",
}

const myProjects = [
  {
    id: 1,
    name: "elephant-php/ttl",
    projectUrl: "https://github.com/elephant-php/ttl",
    links: [
      {label: "GitHub", href: "https://github.com/elephant-php/ttl"},
      {label: "Packagist", href: "https://packagist.org/packages/elephant-php/ttl"},
    ],
    tags: ["library", "php", "cache"],
  },
  {
    id: 2,
    name: "elephant-php/byte-size",
    projectUrl: "https://packagist.org/packages/elephant-php/byte-size",
    links: [
      {label: "GitHub", href: "https://github.com/elephant-php/byte-size"},
      {label: "Packagist", href: "https://packagist.org/packages/elephant-php/byte-size"},
    ],
    tags: ["library", "php", "utility"],
  },
  {
    id: 3,
    name: "elephant-php/duration",
    projectUrl: "https://packagist.org/packages/elephant-php/duration",
    links: [
      {label: "GitHub", href: "https://github.com/elephant-php/duration"},
      {label: "Packagist", href: "https://packagist.org/packages/elephant-php/duration"},
    ],
    tags: ["library", "php", "time"],
  },
  {
    id: 4,
    name: "elephant-php/otp",
    projectUrl: "https://packagist.org/packages/elephant-php/otp",
    links: [
      {label: "GitHub", href: "https://github.com/elephant-php/otp"},
      {label: "Packagist", href: "https://packagist.org/packages/elephant-php/otp"},
    ],
    tags: ["code-generator", "otp", "php"],
  },
]

const jffProjects = [
  {
    id: 1,
    name: "fmt",
    projectUrl: "https://github.com/Pekhov14/fmt",
    links: [
      {label: "GitHub", href: "https://github.com/Pekhov14/fmt"},
      {label: "Release v1.0.0", href: "https://github.com/Pekhov14/fmt/releases/tag/v1.0.0"},
    ],
    tags: ["macos", "swift", "utility", "just-for-fun"],
  },
]

function parseDate(dateString: string): Date {
  const normalizedDate = dateString
    .replace(/(\w+) (\d+),? (\d+)/, '$1 $2, $3')
    .replace(/(\w+) (\d+) (\d+)/, '$1 $2, $3')

  return new Date(normalizedDate)
}

const sortedProjects = [...projects].sort((a, b) =>
  parseDate(b.date).getTime() - parseDate(a.date).getTime(),
)

export function OpenSourcePage() {
  const {locale, t} = useI18n()
  const copy = t.openSource
  const statuses = copy.statuses as Record<string, string>
  const projectDescriptions = copy.projectDescriptions as Record<string, string>
  const prDescriptions = copy.prDescriptions as Record<string, string>

  const renderProjects = (items: typeof myProjects) => (
    <div className="w-full grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <Card
          key={`${item.name}-${item.id}`}
          className="border-[var(--site-border)] bg-[var(--site-panel)] shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
        >
          <CardHeader className="space-y-3">
            <CardTitle className="text-xl leading-snug text-[var(--site-text)]">
              <a
                href={item.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[var(--site-accent)] transition-colors"
              >
                {item.name}
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            </CardTitle>

            <div className="flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span key={tag} className="inline-flex items-center rounded-full border border-[var(--site-border)] bg-[var(--site-card)] px-2.5 py-1 text-xs font-medium text-[var(--site-text)] capitalize">
                  {tag}
                </span>
              ))}
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <p className="text-sm leading-7 text-[var(--site-muted)]">
              {projectDescriptions[item.name]}
            </p>

            <div className="flex flex-wrap gap-3">
              {item.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--site-accent)] underline underline-offset-4 hover:opacity-80 transition-opacity"
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )

  return (
    <main className="min-h-screen bg-[var(--site-bg)] text-[var(--site-text)] px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <h1 className="text-4xl font-bold leading-[0.95] tracking-[0.02em] sm:text-5xl md:text-6xl">
            {copy.heading}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--site-muted)] sm:text-base">
            {copy.intro}
          </p>
        </div>

        <div className="w-full overflow-x-auto rounded-2xl border border-[var(--site-border)] bg-[var(--site-panel)] shadow-sm">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-[var(--site-card)] text-[var(--site-text)]">
              <tr>
                {columns.map((column, index) => (
                  <th key={column.uid} scope="col" className="border-b border-[var(--site-border)] px-4 py-3 font-semibold">
                    {copy.columns[index] ?? column.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedProjects.map((item) => {
                const status = item.status.toLowerCase()

                return (
                  <tr key={item.id} className="border-b border-[var(--site-border)] transition-colors last:border-0 hover:bg-[var(--site-card)]/50">
                    <td className="px-4 py-4 font-medium text-[var(--site-text)]">{item.project}</td>
                    <td className="px-4 py-4">
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[var(--site-accent)] underline underline-offset-4 transition-opacity hover:opacity-80"
                      >
                        {copy.viewPr}
                      </a>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center gap-1.5 font-medium ${statusClassMap[status] ?? ''}`}>
                        {statusIconMap[status]}
                        {statuses[status] ?? item.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-[var(--site-muted)]">
                      <span className="inline-flex items-center gap-2">
                        <Calendar className="h-4 w-4" aria-hidden="true" />
                        {formatLocaleDate(item.date, locale, {year: 'numeric', month: 'short', day: 'numeric'})}
                      </span>
                    </td>
                    <td className="min-w-[220px] px-4 py-4 text-[var(--site-muted)]">
                      {prDescriptions[item.description] ?? item.description}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-16 mb-8">
          <h2 className="text-3xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-4xl text-[var(--site-text)]">
            {copy.personalHeading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--site-muted)] sm:text-base">
            {copy.personalIntro}
          </p>
        </div>

        {renderProjects(myProjects)}

        <div className="mt-16 mb-8">
          <h2 className="text-3xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-4xl text-[var(--site-text)]">
            {copy.justForFunHeading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--site-muted)] sm:text-base">
            {copy.justForFunIntro}
          </p>
        </div>

        {renderProjects(jffProjects)}
      </div>
    </main>
  )
}
