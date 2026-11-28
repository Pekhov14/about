import './globals.css'
import {Almarai} from 'next/font/google';
import {Menu} from '@/components/layout/Menu';
import {Footer} from '@/components/layout/Footer';
import { Metadata } from 'next';
import { Analytics } from "@vercel/analytics/next"
import { createMetadata } from '@/lib/seo';
import { AnimationProvider } from '@/components/AnimationProvider';

const almarai = Almarai({
  subsets: ['latin'],
  weight: ['300', '400', '700', '800'],
  variable: '--font-almarai',
  display: 'swap',
});

const title = 'Anthony Pekhov — Backend Developer (PHP / Symfony)';
const description = 'Hello, it\'s Anthony. 👋 I\'m a software developer with a focus on backend development. I usually use PHP (OpenCart, Symfony) and do a bit of frontend work in JS (React).';

export const metadata: Metadata = createMetadata({
    title,
    description,
    path: '/',
});

export default function RootLayout({ children }) {
  return (
            <html lang="en" className={almarai.variable} suppressHydrationWarning>
            <body className="min-h-screen bg-[var(--site-bg)] text-[var(--site-text)] antialiased">
            <script
              dangerouslySetInnerHTML={{
                __html: `(function(){try{var t=localStorage.getItem('theme');var d=(t==='light'||t==='dark')?t:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=d;if(d==='dark'){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}var l=localStorage.getItem('locale');if(l==='en'||l==='ru'||l==='uk'){document.documentElement.lang=l}}catch(e){}})();`,
              }}
            />
            <AnimationProvider>
              <Menu />
              <div className="pb-20 lg:pb-0">
                {children}
                <Footer />
              </div>
            </AnimationProvider>
            {process.env.NODE_ENV === 'production' && <Analytics />}
            <link rel="preconnect" href="https://va.vercel-scripts.com"/>
            <link rel="apple-touch-icon" sizes="180x180" href="/assets/img/apple-touch-icon.png"/>
            <link rel="msapplication-TileImage" href="/assets/img/apple-touch-icon.png"/>
            </body>
            </html>
  )
}
