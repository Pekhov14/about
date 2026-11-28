'use client'

import React from 'react'
import {LazyMotion, MotionConfig} from 'framer-motion'
import {LocaleProvider} from '@/lib/i18n'

// Loaded as a separate chunk; pages only ship the lightweight `m` component.
const loadMotionFeatures = () => import('@/lib/motion-features').then((mod) => mod.default)

export function Providers({children}: {children: React.ReactNode}) {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <LocaleProvider>{children}</LocaleProvider>
      </MotionConfig>
    </LazyMotion>
  )
}
