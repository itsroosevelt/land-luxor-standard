'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

/**
 * Short risk disclosure shown next to calls to action and in the footer.
 * The full text lives on /risks, /disclaimer and /terms.
 */
export function RiskNotice({ className = '', tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
    const t = useTranslations('Legal.notice');
    const text = tone === 'light' ? 'text-[#666666]' : 'text-white/45';
    const link = tone === 'light' ? 'text-[#111111]' : 'text-white/80';

    return (
        <aside role="note" aria-label={t('label')} className={`w-full max-w-3xl mx-auto text-center ${className}`}>
            <p className={`text-xs leading-relaxed ${text}`}>
                <strong className={`font-semibold ${link}`}>{t('label')}:</strong> {t('text')}{' '}
                <Link href="/risks" className={`underline underline-offset-4 hover:opacity-80 ${link}`}>{t('link')}</Link>
            </p>
        </aside>
    );
}
