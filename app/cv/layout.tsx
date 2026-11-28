import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createMetadata } from '@/lib/seo'

export const metadata: Metadata = createMetadata({
  title: 'CV — Anthony Pekhov (Backend Developer)',
  description:
    'Resume and skills of Anthony Pekhov: PHP, Symfony, OpenCart, React, SQL and experience with integrations.',
  path: '/cv',
})

export default function CvLayout({ children }: { children: ReactNode }) {
  return children
}
