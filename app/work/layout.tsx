import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createMetadata } from '@/lib/seo'

export const metadata: Metadata = createMetadata({
  title: 'Work experience — Anthony Pekhov (PHP, Symfony)',
  description:
    'Backend and full stack experience: Symfony, OpenCart, React, integrations and marketing analytics.',
  path: '/work',
})

export default function WorkLayout({ children }: { children: ReactNode }) {
  return children
}
