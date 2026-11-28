import React from "react";
import {Logo} from "@/components/ui/Logo";
import lastUpdatedData from "@/public/last-updated.json";
import {formatLocaleDate, getDictionary, type Locale} from "@/lib/i18n";

const lastUpdatedDate = new Date(
    lastUpdatedData.lastUpdated.replace(' ', 'T').replace(/ ([+-]\d{4})$/, '$1')
);

const Footer = ({locale}: {locale: Locale}) => {
    const currentYear = new Date().getFullYear();
    const copy = getDictionary(locale).footer
    const lastUpdated = formatLocaleDate(lastUpdatedDate, locale);

    return (
        <footer className="section-footer px-4 sm:px-6 py-6">
            <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
                <div className="flex items-center gap-4">
                    <div className="shrink-0">
                        <Logo/>
                    </div>
                    <div className="text-sm text-[var(--site-muted)]">
                        <div className="font-medium text-[var(--site-text)]">© {currentYear} Anthony Pekhov</div>
                        <div>{copy.madeWith}</div>
                    </div>
                </div>
                <div className="text-xs text-[var(--site-muted)] text-center sm:text-right">
                    {copy.lastUpdated} {lastUpdated}
                </div>
            </div>
        </footer>
    )
}

export {Footer}
