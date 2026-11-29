'use client'

import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {ArrowLeft} from 'lucide-react'
import {getDictionary, localeFromPath, localePath, type Locale} from '@/lib/i18n'

export function NotFoundPage({locale}: {locale?: Locale} = {}) {
    const pathname = usePathname() || '/'
    const activeLocale = locale ?? localeFromPath(pathname)
    const t = getDictionary(activeLocale).notFound

    return (
        <main className="flex min-h-[60vh] items-center bg-[var(--site-bg)] px-4 py-20 text-[var(--site-text)] sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--site-muted)]">404</p>
                <h1 className="mt-4 text-4xl font-bold leading-[0.95] tracking-[0.02em] sm:text-6xl">
                  {t.heading}
                </h1>
                <p className="mt-5 text-sm leading-7 text-[var(--site-muted)] sm:text-base">
                  {t.text}
                </p>
                <Link
                  href={localePath(activeLocale, '/')}
                  className="mt-8 inline-flex items-center gap-2 rounded-full border border-[var(--site-border)] bg-[var(--site-panel)] px-5 py-3 text-sm font-bold transition-colors hover:bg-[var(--site-card)]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  {t.backHome}
                </Link>
            </div>
        </main>
    )
}
