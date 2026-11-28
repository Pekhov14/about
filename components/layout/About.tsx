'use client'

import Image from 'next/image'
import {m} from 'framer-motion'
import {useI18n} from '@/components/I18nProvider'

const About = () => {
    const {t} = useI18n()
    const copy = t.home.about

    return (
        <section id="about" className="relative overflow-hidden bg-[var(--site-bg)] px-4 py-20 text-[var(--site-text)] sm:px-6 lg:px-8">
            <div className="ap-grid pointer-events-none absolute inset-0 opacity-[0.12]" />

            <div className="relative mx-auto max-w-7xl">
                <m.div
                    initial={{opacity: 0, y: 20}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true, margin: '-100px'}}
                    transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
                    className="mb-10"
                >
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[var(--site-muted)]">{copy.eyebrow}</p>
                    <h2 className="max-w-4xl text-4xl font-bold leading-[0.95] tracking-[-0.05em] sm:text-5xl md:text-6xl">
                        {copy.heading}
                    </h2>
                </m.div>

                <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
                    <m.div
                        initial={{opacity: 0, y: 22}}
                        whileInView={{opacity: 1, y: 0}}
                        viewport={{once: true, margin: '-100px'}}
                        transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
                        className="relative overflow-hidden rounded-[2rem] border border-[var(--site-border)] bg-[var(--site-panel)] p-7 sm:p-9 lg:p-10 shadow-sm"
                    >
                        <p className="max-w-2xl text-base leading-7 text-[var(--site-text)] sm:text-lg sm:leading-8">
                            {copy.lead}
                        </p>

                        <div className="mt-8 space-y-4 text-base leading-7 text-[var(--site-muted)] sm:text-lg sm:leading-8">
                            <p>{copy.body1}</p>
                            <p>{copy.body2}</p>
                        </div>
                    </m.div>

                    <m.div
                        initial={{opacity: 0, y: 22}}
                        whileInView={{opacity: 1, y: 0}}
                        viewport={{once: true, margin: '-100px'}}
                        transition={{duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
                        className="flex min-h-[360px] flex-col overflow-hidden rounded-[2rem] border border-[var(--site-border)] bg-[var(--site-panel)] shadow-sm sm:min-h-[440px] lg:min-h-full"
                    >
                        <div className="flex items-center gap-2 border-b border-[var(--site-border)] bg-[var(--site-card)]/70 px-5 py-4">
                            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                            <span className="ml-3 text-xs font-medium tracking-[0.08em] text-[var(--site-muted)]">{copy.windowLabel}</span>
                        </div>

                        <div className="relative flex-1 min-h-[320px] p-4 sm:min-h-[400px] sm:p-6">
                            <Image
                                src="/assets/img/pekhov_anton.jpeg"
                                alt={copy.imageAlt}
                                fill
                                sizes="(max-width: 1024px) 100vw, 45vw"
                                className="object-contain object-center"
                            />
                        </div>
                    </m.div>
                </div>
            </div>
        </section>
    )
}

export {About}
