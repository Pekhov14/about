'use client'

import {usePathname} from 'next/navigation'
import {RootShell} from '@/components/RootShell'
import {NotFoundPage} from '@/components/pages/NotFoundPage'
import {localeFromPath} from '@/lib/i18n'

export function GlobalNotFoundPage() {
  const pathname = usePathname() || '/'
  const locale = localeFromPath(pathname)

  return (
    <RootShell locale={locale}>
      <NotFoundPage locale={locale} />
    </RootShell>
  )
}
