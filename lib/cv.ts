import type {Locale} from '@/lib/i18n'

export const CV_FILE_NAME = 'cv_anton_pekhov_backend_developer.pdf'

const CV_DOWNLOAD_PATHS: Record<Locale, string> = {
    en: `/download/en/${CV_FILE_NAME}`,
    ru: `/download/ru/${CV_FILE_NAME}`,
    uk: `/download/uk/${CV_FILE_NAME}`,
}

export function cvDownloadHref(locale: Locale): string {
    return CV_DOWNLOAD_PATHS[locale]
}
