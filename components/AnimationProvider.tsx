'use client'

import React from 'react'
import {LazyMotion, MotionConfig} from 'framer-motion'

// Motion features are loaded only on routes that actually animate.
const loadMotionFeatures = () => import('@/lib/motion-features').then((mod) => mod.default)

export function AnimationProvider({children}: {children: React.ReactNode}) {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}
