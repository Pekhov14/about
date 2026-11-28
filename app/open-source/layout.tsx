import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { createMetadata } from '@/lib/seo'

export const metadata: Metadata = createMetadata({
  title: 'Open source — Anthony Pekhov',
  description:
    'PHP libraries from elephant-php, open source pull requests and small macOS utilities by Anthony Pekhov.',
  path: '/open-source',
})

export default function OpenSourceLayout({ children }: { children: ReactNode }) {
  return children
}
