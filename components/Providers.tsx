'use client'

import React from 'react'
import {MotionConfig} from 'framer-motion'
import {LocaleProvider} from '@/lib/i18n'

export function Providers({children}: {children: React.ReactNode}) {
  return (
    <MotionConfig reducedMotion="user">
      <LocaleProvider>{children}</LocaleProvider>
    </MotionConfig>
  )
}
