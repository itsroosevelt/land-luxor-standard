'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { Check, ChevronLeft, ChevronRight, Copy } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { BlueParticles } from '@/components/home/BlueParticles';
import { LXR } from '@/lib/token/lxr';

/*
 * No wallet connection here: each button is a plain link that opens the LXR token inside the app,
 * where the person sees its details and buys. Plain <a> taps are what lets a phone open the app.
 */
const TOKEN_URL = `https://jup.ag/tokens/${LXR.mint}`;
// Phantom's token-page link (docs.phantom.com/phantom-deeplinks/other-methods/fungible).
const PHANTOM_URL = `https://phantom.com/ul/v1/fungible?token=${encodeURIComponent(`solana:101/address:${LXR.mint}`)}`;

type App = {
    label: string;
    icon?: string;
    /** Listed but blocked until the link exists. */
    soon?: boolean;
    /** Link on a computer. */
    desktop?: string;
    /** Link on a phone or tablet. Without it, computer only. */
    mobile?: string;
};

// Shown in this order.
const APPS: App[] = [
    { label: 'Royalty', icon: '/assets/icons/royalty-square.webp', soon: true },
    { label: 'Phantom', icon: '/assets/icons/wallets/phantom.svg', desktop: TOKEN_URL, mobile: PHANTOM_URL },
    { label: 'Fuse', icon: '/assets/icons/wallets/fuse.webp', soon: true },
    { label: 'SquadsX', icon: '/assets/icons/wallets/squadsx.webp', desktop: TOKEN_URL },
    // The Jupiter app claims jup.ag/tokens/*, so the same link opens it on a phone.
    { label: 'Jupiter', icon: '/assets/icons/wallets/jupiter.webp', desktop: TOKEN_URL, mobile: TOKEN_URL },
    { label: 'Robinhood Wallet', icon: '/assets/icons/wallets/robinhood-wallet.webp', soon: true },
    { label: 'Robinhood', icon: '/assets/icons/wallets/robinhood.webp', soon: true },
    {
        label: 'Coinbase Wallet', icon: '/assets/icons/wallets/coinbase.webp', desktop: TOKEN_URL,
        mobile: `https://go.cb-w.com/dapp?cb_url=${encodeURIComponent(TOKEN_URL)}`,
    },
];

const COPY = {
    en: {
        title: 'Get LXR', subtitle: 'Choose your app to see the token', soon: 'Coming soon', desktop: 'Computer only',
        note: 'Buying opens with the market launch, planned for January 2027.',
        address: 'Official token address', copy: 'Copy address', copied: 'Copied', back: 'Back',
        legal: ['By continuing, you confirm that you have read and agree to the ', 'Terms and Conditions', ' and ', 'Privacy Policy', ' of Luxor, and that you are not a resident of or located in a sanctioned country or region.'],
    },
    es: {
        title: 'Consigue LXR', subtitle: 'Elige tu app para ver el token', soon: 'Próximamente', desktop: 'Solo computadora',
        note: 'La compra se abre con el lanzamiento al mercado, previsto para enero de 2027.',
        address: 'Dirección oficial del token', copy: 'Copiar dirección', copied: 'Copiada', back: 'Volver',
        legal: ['Al continuar, confirmas que leíste y aceptas los ', 'Términos y Condiciones', ' y la ', 'Política de Privacidad', ' de Luxor, y que no resides ni te encuentras en un país o región sancionado.'],
    },
};

const ROW = 'flex min-h-16 w-full items-center gap-4 rounded-2xl border border-white/10 px-5 text-white sm:px-6';

// iPadOS says it is a Mac; the touch screen gives it away.
const isMobile = () =>
    /android|iphone|ipad|ipod/i.test(navigator.userAgent) || (/macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

export function ConnectClient() {
    const locale = useLocale() === 'es' ? 'es' : 'en';
    const c = COPY[locale];
    const [mobile, setMobile] = useState(false);
    const [copied, setCopied] = useState(false);

    useEffect(() => { setMobile(isMobile()); }, []);

    const copy = () => {
        navigator.clipboard.writeText(LXR.mint).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }).catch(console.error);
    };

    const row = (app: App) => {
        const href = app.soon ? undefined : mobile ? app.mobile : app.desktop;
        const content = (
            <>
                {app.icon
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={app.icon} alt="" className="h-9 w-9 shrink-0 rounded-lg" />
                    : <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 font-semibold">{app.label[0]}</span>}
                <span className="font-medium">{app.label}</span>
                <span className="ml-auto flex items-center text-right text-xs text-white/40">
                    {href ? <ChevronRight size={18} /> : app.soon ? c.soon : c.desktop}
                </span>
            </>
        );
        if (!href) return <div key={app.label} aria-disabled="true" className={`${ROW} opacity-50`}>{content}</div>;
        return (
            // On a computer the token page opens in a new tab; on a phone, the same tab hands over to the app.
            <a key={app.label} href={href} rel="noopener noreferrer" target={mobile ? undefined : '_blank'}
                className={`${ROW} transition-colors hover:border-white/30 hover:bg-white/5 active:bg-white/10`}>
                {content}
            </a>
        );
    };

    return (
        <div className="-mt-16 flex min-h-screen flex-col items-center justify-center bg-black px-4 py-12 sm:px-6 sm:py-20">
            <BlueParticles />
            <div className="relative z-10 w-full max-w-md">
                <Link href="/" className="mb-6 inline-flex min-h-11 items-center gap-2 text-lg text-white/50 hover:text-white sm:mb-10">
                    <ChevronLeft size={26} />{c.back}
                </Link>

                <h1 className="text-center text-3xl font-semibold text-white">{c.title}</h1>
                <p className="mb-8 mt-3 text-center text-lg text-white/50">{c.subtitle}</p>

                <div className="flex flex-col gap-3">{APPS.map(row)}</div>

                <p className="mt-6 text-center text-sm text-white/70">{c.note}</p>

                <div className="mt-6 rounded-2xl border border-white/10 p-4 text-center">
                    <p className="text-xs text-white/50">{c.address}</p>
                    <p className="mt-2 break-all font-mono text-sm text-white">{LXR.mint}</p>
                    <button type="button" onClick={copy} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm text-blue-500">
                        {copied ? <Check size={16} /> : <Copy size={16} />}{copied ? c.copied : c.copy}
                    </button>
                </div>

                <p className="mt-6 text-center text-xs leading-relaxed text-white/50">
                    {c.legal[0]}<Link href="/terms" className="text-blue-500 underline">{c.legal[1]}</Link>
                    {c.legal[2]}<Link href="/privacy" className="text-blue-500 underline">{c.legal[3]}</Link>{c.legal[4]}
                </p>
            </div>
        </div>
    );
}
