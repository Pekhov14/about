import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowLeft } from 'lucide-react'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Page not found — Anthony Pekhov',
  description: 'The page you are looking for does not exist or has moved.',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <>
      <main className="flex min-h-[60vh] items-center bg-[var(--site-bg)] px-4 py-20 text-[var(--site-text)] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--site-muted)]">404</p>
          <h1 className="mt-4 text-4xl font-bold leading-[0.95] tracking-[-0.05em] sm:text-6xl">
            Page not found
          </h1>
          <p className="mt-5 text-sm leading-7 text-[var(--site-muted)] sm:text-base">
            The page you were looking for doesn&apos;t exist or has moved.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-[var(--site-border)] bg-[var(--site-panel)] px-5 py-3 text-sm font-bold transition-colors hover:bg-[var(--site-card)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
