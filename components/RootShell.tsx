import {Analytics} from '@vercel/analytics/next'
import {AnimationProvider} from '@/components/AnimationProvider'
import {I18nProvider} from '@/components/I18nProvider'
import {Menu} from '@/components/layout/Menu'
import {Footer} from '@/components/layout/Footer'
import type {Locale} from '@/lib/i18n'

export function RootShell({locale, children}: {locale: Locale; children: React.ReactNode}) {
  return (
    <>
      <AnimationProvider>
        <I18nProvider locale={locale}>
          <Menu />
          <div className="pb-20 lg:pb-0">
            {children}
            <Footer locale={locale} />
          </div>
        </I18nProvider>
      </AnimationProvider>
      {process.env.NODE_ENV === 'production' && <Analytics />}
    </>
  )
}
