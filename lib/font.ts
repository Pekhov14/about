import {Almarai, Manrope} from 'next/font/google'

export const almarai = Almarai({
  subsets: ['latin'],
  weight: ['300', '400', '700', '800'],
  variable: '--font-almarai',
  display: 'swap',
})

// Almarai has no Cyrillic glyphs, so ru/uk text needs a matching fallback.
export const cyrillic = Manrope({
  subsets: ['cyrillic'],
  variable: '--font-cyrillic',
  display: 'swap',
})
