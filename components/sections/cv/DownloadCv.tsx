"use client";

import React from "react";
import { Download } from "lucide-react";
import {useI18n} from '@/components/I18nProvider'
import type {Locale} from '@/lib/i18n'

const CV_FILES: Record<Locale, string> = {
    en: '/download/en/cv_anton_pekhov_backend_developer.pdf',
    ru: '/download/ru/cv_anton_pekhov_backend_developer.pdf',
    uk: '/download/uk/cv_anton_pekhov_backend_developer.pdf',
}

const DownloadCv = () => {
    const {locale, t} = useI18n()

    return (
        <a
            href={CV_FILES[locale]}
            download="cv_anton_pekhov_backend_developer.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--site-border)] px-5 py-3 text-sm font-bold text-[var(--site-text)] transition-colors hover:bg-[var(--site-panel)]"
        >
            <Download className="h-4 w-4" aria-hidden="true" />
            {t.cv.downloadCv}
        </a>
    )
}

export {DownloadCv}
