'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

/**
 * Replaces the old "Participate now" buttons: the LXR private sale closed on
 * October 31, 2026 and no public sale is run from this website.
 */
export function SaleClosedBadge({ className = '' }: { className?: string }) {
    const t = useTranslations('Legal.sale_closed');

    return (
        <div className={`inline-flex flex-col items-center gap-2 ${className}`}>
            <span
                aria-disabled="true"
                className="inline-flex items-center justify-center px-10 py-2 rounded-full border border-white/15 bg-white/5 text-white/70 text-sm font-medium cursor-not-allowed"
            >
                {t('label')}
            </span>
            <Link href="/risks" className="text-xs text-white/40 hover:text-white/70 underline underline-offset-4 transition-colors">
                {t('risks_link')}
            </Link>
        </div>
    );
}
