"use client";

import Image from "next/image";
import {DownloadCv} from "@/components/sections/cv/DownloadCv";
import { CiCoffeeCup } from "react-icons/ci";

export default function Cv() {

    return (
        <>
            <main className="min-h-screen bg-[var(--site-bg)] px-4 py-16 text-[var(--site-text)] sm:px-6 sm:py-20 lg:px-8">
                <div className="mx-auto max-w-5xl">
                    <div className="mb-10 flex flex-col items-center text-center">
                        <h1 className="text-4xl font-bold leading-[0.95] tracking-[-0.05em] sm:text-5xl md:text-6xl">
                            Anthony Pekhov CV
                        </h1>
                        <div className="mt-6">
                            <DownloadCv />
                        </div>
                    </div>

                    <div
                        id="cv-container"
                        className="mx-auto grid max-w-4xl grid-cols-1 gap-8 rounded-2xl border border-[var(--site-border)] bg-[var(--site-panel)] p-6 shadow-sm sm:p-8 md:grid-cols-2"
                    >
                        <div className="col-span-1">
                            <div className="mb-8 text-center">
                                <div className="inline-block">
                                    <Image
                                        src="/assets/img/pekhov_anton.jpeg"
                                        alt="Pekhov Anton php developer"
                                        width={100}
                                        height={100}
                                        className="mx-auto mb-4 h-24 w-24 rounded-full border-4 border-[var(--site-border)] object-cover object-center"
                                    />
                                </div>
                                <h2 className="text-2xl font-bold text-[var(--site-text)]">Anthony Pekhov</h2>
                                <p className="text-[var(--site-muted)]">Backend Developer (PHP / Symfony)</p>
                            </div>

                            <div>
                                <h3 className="mb-2 text-xl font-semibold text-[var(--site-text)]">Contacts</h3>
                                <p className="text-[var(--site-muted)]">
                                    <a href="https://t.me/Anthony_1654" className="text-[var(--site-text)] hover:text-[var(--site-accent)] transition-colors">Telegram:</a> @Anthony_1654
                                </p>
                                <p className="text-[var(--site-muted)]">
                                    <a href="https://anton-pekhov.vercel.app/" className="text-[var(--site-text)] hover:text-[var(--site-accent)] transition-colors">My site:</a> anton-pekhov.vercel.app
                                </p>
                            </div>

                            <div className="mt-8">
                                <h3 className="mb-2 text-xl font-semibold text-[var(--site-text)]">Languages</h3>
                                <ul className="list-inside list-disc space-y-1 text-[var(--site-muted)]">
                                    <li><span className="inline-flex items-center gap-1">English (starbucks <CiCoffeeCup className="text-lg" />)</span></li>
                                    <li>Ukrainian</li>
                                    <li>Russian</li>
                                </ul>
                            </div>

                            <div className="mt-8">
                                <h3 className="mb-2 text-xl font-semibold text-[var(--site-text)]">Toolbox</h3>
                                <ul className="list-inside list-disc space-y-1 text-sm text-[var(--site-muted)]">
                                    <li>PHP, JavaScript, SQL, HTML, CSS</li>
                                    <li>MySQL, PostgreSQL, Redis</li>
                                    <li>Composer, npm, Vite</li>
                                    <li>Nginx, Git, Docker</li>
                                    <li>OpenCart, Symfony, Doctrine</li>
                                </ul>
                            </div>

                            <div className="mt-8">
                                <h3 className="mb-2 text-xl font-semibold text-[var(--site-text)]">Education</h3>
                                <div className="mb-4">
                                    <h4 className="text-lg font-medium text-[var(--site-text)]">National Aerospace University &quot;KHAI&quot;</h4>
                                    <p className="text-[var(--site-muted)]">Telecommunications and radio engineering.</p>
                                    <span className="text-sm text-[var(--site-muted)]">2017 - 2021</span>
                                </div>
                            </div>
                        </div>

                        <div className="col-span-1">
                            <div>
                                <h3 className="mb-4 text-xl font-semibold text-[var(--site-text)]">Work Experience</h3>

                                <div className="mb-5">
                                    <h4 className="text-lg font-medium text-[var(--site-text)]">👨‍💻 Freelance</h4>
                                    <p className="text-sm text-[var(--site-muted)]">Now</p>
                                </div>

                                <div className="mb-5">
                                    <h4 className="text-lg font-medium text-[var(--site-text)]">👨‍💻 Small price</h4>
                                    <p className="text-[var(--site-muted)]">Full Stack Developer | <span className="text-sm">December 2024 - December 2025</span></p>
                                    <p className="mt-1 text-[var(--site-muted)]">Built a Symfony + React dashboard to replace manual marketing spreadsheets.</p>
                                    <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-[var(--site-muted)]">
                                        <li>Connected ad platforms (Facebook, Google, TikTok), Tilda/WooCommerce orders, Voiptime CRM and Finmap</li>
                                        <li>Automated ad-effectiveness calculations and Excel export</li>
                                        <li>Added role-based access and in-app + Telegram notifications</li>
                                    </ul>
                                </div>

                                <div className="mb-5">
                                    <h4 className="text-lg font-medium text-[var(--site-text)]">👨‍💻 Corefy</h4>
                                    <p className="text-[var(--site-muted)]">Backend Developer | <span className="text-sm">May 2023 - July 2023</span></p>
                                    <p className="mt-1 text-[var(--site-muted)]">Backend developer on a payment orchestration platform.</p>
                                    <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-[var(--site-muted)]">
                                        <li>Worked on payment provider connectors</li>
                                        <li>Investigated issues in ELK logs and implemented logic patches</li>
                                        <li>Fixed bugs reported in Sentry</li>
                                    </ul>
                                </div>

                                <div className="mb-5">
                                    <h4 className="text-lg font-medium text-[var(--site-text)]">👨‍💻 Stellium <span className="text-xs text-[var(--site-muted)]">(Local Web Studio)</span></h4>
                                    <p className="text-[var(--site-muted)]">Full Stack Developer | <span className="text-sm">July 2020 - April 2023 (~2 years 10 months)</span></p>
                                    <p className="mt-1 text-[var(--site-muted)]">Built and supported OpenCart stores and a Symfony + React CRM.</p>
                                    <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-[var(--site-muted)]">
                                        <li>OpenCart: performance optimization, SEO and client features</li>
                                        <li>CRM with Symfony 5 and React/TypeScript</li>
                                        <li>REST API and system integrations</li>
                                        <li>Caching, asset compression and SQL tuning</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
