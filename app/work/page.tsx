"use client";

import { m } from "framer-motion";

export default function Work() {
    const workData = [
        {
            company: 'Small price (project)',
            date: 'December 2024 - December 2025 (1 year + support)',
            positions: [
                {
                    title: 'Full Stack Developer (Symfony + React)',
                    description: 'Marketing dashboard instead of Google Sheets\n' +
                        'The marketing team tracked ads, orders, calls and expenses in several Google Sheets. ' +
                        'I built one Symfony + React dashboard that pulls data from ads, orders, CRM and finance, ' +
                        'calculates ad effectiveness, exports Excel reports and sends alerts.\n' +
                        '\n' +
                        'Connected ad platforms (Facebook, Google, TikTok), Tilda/WooCommerce orders, Voiptime CRM and Finmap.\n' +
                        'Automated ad-effectiveness formulas and Excel export.\n' +
                        'Added role-based access and in-app + Telegram notifications.\n' +
                        'Manual sheet updates were replaced by one dashboard; reports and expense tracking are generated automatically.\n' +
                        '\n' +
                        'Stack: PHP 8.4, Symfony 7.2, API Platform 4, React 18, React-admin 5, Redis 7 (cache & queue), MariaDB 10, Docker, CI/CD.',
                    technologies: ['PHP 8.4', 'Symfony 7.4', 'API Platform 4', 'React 18', 'React-admin 5', 'Redis 7 (cache & queue)', 'MariaDB 10', 'Docker', 'CI/CD'],
                },
            ],
        },
        {
            company: 'Corefy',
            date: 'May 2023 - July 2023 (3 months)',
            positions: [
                {
                    title: 'Backend Developer',
                    description: 'Backend developer on a payment orchestration platform. ' +
                        'Worked on provider connectors, investigated issues in ELK logs and fixed bugs reported in Sentry.\n' +
                        '\n' +
                        'Stack: Symfony 5, PostgreSQL, ELK, Sentry.',
                    technologies: ['Symfony 5', 'PostgreSQL', 'ELK', 'Sentry'],
                },
            ],
        },
        {
            company: 'Stellium (Local Web Studio)',
            date: 'July 2020 - April 2023 (~2 years 10 months)',
            positions: [
                {
                    title: 'Full Stack Developer',
                    description: 'Built and supported OpenCart stores and a Symfony + React CRM. ' +
                        'Work included REST API, caching, asset compression, SQL tuning, SEO and client features.\n' +
                        '\n' +
                        'Stack: PHP, JavaScript/TypeScript, Symfony 5, React, OpenCart, PostgreSQL, Redis, MySQL.',
                    technologies: ['PHP', 'JavaScript', 'TypeScript', 'Symfony 5', 'React', 'OpenCart', 'PostgreSQL', 'Redis', 'MySQL'],
                },
            ],
        },
    ];

    return (
        <>
            <main className="min-h-screen bg-[var(--site-bg)] text-[var(--site-text)] px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
                <div className="mx-auto max-w-5xl">
                    <m.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-12"
                    >
                        <h1 className="text-4xl font-bold leading-[0.95] tracking-[-0.05em] sm:text-5xl md:text-6xl">
                            Work experience
                        </h1>
                        <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--site-muted)] sm:text-base">
                            Companies and web studios I have worked with
                        </p>
                    </m.div>

                    <div className="space-y-6">
                        {workData.map((work, workIndex) => (
                            <m.article
                                key={workIndex}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: workIndex * 0.08 }}
                                className="rounded-2xl border border-[var(--site-border)] bg-[var(--site-panel)] p-6 sm:p-8 shadow-sm"
                            >
                                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                                    <h2 className="text-2xl font-bold tracking-[-0.03em] text-[var(--site-text)]">{work.company}</h2>
                                    <div className="text-sm text-[var(--site-muted)] sm:text-right sm:whitespace-nowrap">{work.date}</div>
                                </div>

                                <div className="mt-5 space-y-6">
                                    {work.positions.map((position, positionIndex) => (
                                        <div key={positionIndex}>
                                            <div className="text-lg font-semibold text-[var(--site-text)]">{position.title}</div>
                                            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[var(--site-muted)] sm:text-base">
                                                {position.description}
                                            </p>
                                            <div className="mt-4 flex flex-wrap gap-2">
                                                {position.technologies.map((tech, techIndex) => (
                                                    <span
                                                        key={techIndex}
                                                        className="inline-flex items-center rounded-full border border-[var(--site-border)] bg-[var(--site-card)] px-3 py-1 text-xs font-medium text-[var(--site-text)] sm:text-sm"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </m.article>
                        ))}
                    </div>
                </div>
            </main>
        </>
    );
}
