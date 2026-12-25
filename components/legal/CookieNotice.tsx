'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';

const KEY = 'luxor-cookie-consent';

const COPY = {
    en: { text: 'We use analytics cookies only if you accept them.', accept: 'Accept', reject: 'Reject', more: 'Privacy Policy' },
    es: { text: 'Usamos cookies de analítica solo si las aceptas.', accept: 'Aceptar', reject: 'Rechazar', more: 'Política de privacidad' },
};

function grantAnalytics() {
    const w = window as any;
    w.dataLayer = w.dataLayer || [];
    // gtag reads the arguments object, so this must not be an arrow function or a plain array
    w.gtag = w.gtag || function gtag() { w.dataLayer.push(arguments); };
    w.gtag('consent', 'update', { analytics_storage: 'granted' });
}

export function CookieNotice() {
    const c = COPY[useLocale() === 'es' ? 'es' : 'en'];
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem(KEY);
        // wait a tick so the default "denied" script runs first
        if (saved === 'accepted') setTimeout(grantAnalytics, 1000);
        else if (saved !== 'rejected') setOpen(true);
    }, []);

    if (!open) return null;

    const choose = (value: 'accepted' | 'rejected') => {
        localStorage.setItem(KEY, value);
        if (value === 'accepted') grantAnalytics();
        setOpen(false);
    };

    return (
        <div role="dialog" aria-label="Cookies" className="fixed bottom-4 inset-x-4 md:inset-x-auto md:left-6 md:max-w-sm z-[100] rounded-2xl border border-white/10 bg-black/90 backdrop-blur-xl p-5">
            <p className="text-sm text-white leading-relaxed">
                {c.text}{' '}
                <Link href="/privacy" className="underline underline-offset-4 text-white/70">{c.more}</Link>
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
                <button onClick={() => choose('rejected')} className="h-9 rounded-xl border border-white/30 text-sm font-semibold text-white hover:bg-white/5">{c.reject}</button>
                <button onClick={() => choose('accepted')} className="h-9 rounded-xl bg-white text-sm font-semibold text-black hover:bg-zinc-200">{c.accept}</button>
            </div>
        </div>
    );
}
