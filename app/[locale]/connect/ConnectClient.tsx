'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { useWallet, type Wallet } from '@solana/wallet-adapter-react';
import { WalletReadyState } from '@solana/wallet-adapter-base';
import { ChevronLeft, Loader2 } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { BlueParticles } from '@/components/home/BlueParticles';
import { LXR } from '@/lib/token/lxr';

type App = {
    label: string;
    match: RegExp;
    icon?: string;
    /** Listed but blocked until the connection exists. */
    soon?: boolean;
    /** Where to install it on a computer. */
    install?: string;
    /** Where a phone goes: inside the app's own browser when it has a link for that. Without it, computer only. */
    mobile?: (page: string, origin: string) => string;
};

// Shown in this order. Any other detected wallet goes at the end.
const APPS: App[] = [
    { label: 'Royalty', match: /^royalty/i, icon: '/assets/icons/royalty-square.webp', soon: true },
    {
        label: 'Phantom', match: /^phantom/i, install: 'https://phantom.app/download',
        mobile: (page, origin) => `https://phantom.app/ul/browse/${encodeURIComponent(page)}?ref=${encodeURIComponent(origin)}`,
    },
    { label: 'Fuse', match: /^fuse/i, icon: '/assets/icons/wallets/fuse.webp', soon: true },
    { label: 'SquadsX', match: /^squadsx/i, install: 'https://chromewebstore.google.com/detail/squadsx/jhmfofkpljgmilikdmkglcmekjnlekda' },
    {
        label: 'Jupiter', match: /^jupiter/i, install: 'https://chromewebstore.google.com/detail/jupiter-wallet/iledlaeogohbilgbfhmbgkgmpplbfboh',
        mobile: () => 'https://jup.ag/wallet',
    },
    { label: 'Robinhood Wallet', match: /^robinhood wallet/i, icon: '/assets/icons/wallets/robinhood-wallet.webp', soon: true },
    { label: 'Robinhood', match: /^robinhood$/i, icon: '/assets/icons/wallets/robinhood.webp', soon: true },
    {
        label: 'Coinbase Wallet', match: /^coinbase/i, icon: '/assets/icons/wallets/coinbase.webp', install: 'https://www.coinbase.com/wallet',
        mobile: (page) => `https://go.cb-w.com/dapp?cb_url=${encodeURIComponent(page)}`,
    },
];

const TOKEN_URL = `https://jup.ag/tokens/${LXR.mint}`;

const COPY = {
    en: {
        title: 'Get started', subtitle: 'Choose how you want to continue', install: 'Install', open: 'Open app', soon: 'Coming soon', desktop: 'Computer only',
        connecting: 'Connecting…', failed: 'Could not connect to {name}. Check your wallet and try again.',
        installHint: 'Once {name} is installed and your wallet is created, come back and reload this page.', reload: 'Reload',
        connected: 'Wallet connected', balance: 'Your balance', loading: 'Loading…', unavailable: 'Not available right now',
        view: 'View LXR', hidden: 'Some wallets hide new tokens. Your balance above is read from the blockchain.',
        disconnect: 'Disconnect', home: 'Back to home', back: 'Back',
        legal: ['By continuing, you confirm that you have read and agree to the ', 'Terms and Conditions', ' and ', 'Privacy Policy', ' of Luxor, and that you are not a resident of or located in a sanctioned country or region.'],
    },
    es: {
        title: 'Comienza', subtitle: 'Elige cómo quieres continuar', install: 'Instalar', open: 'Abrir app', soon: 'Próximamente', desktop: 'Solo computadora',
        connecting: 'Conectando…', failed: 'No se pudo conectar con {name}. Revisa tu wallet e inténtalo de nuevo.',
        installHint: 'Cuando termines de instalar {name} y crear tu wallet, vuelve y recarga esta página.', reload: 'Recargar',
        connected: 'Wallet conectada', balance: 'Tu saldo', loading: 'Cargando…', unavailable: 'No disponible ahora',
        view: 'Ver LXR', hidden: 'Algunas wallets ocultan los tokens nuevos. El saldo de arriba se lee de la blockchain.',
        disconnect: 'Desconectar', home: 'Volver al inicio', back: 'Volver',
        legal: ['Al continuar, confirmas que leíste y aceptas los ', 'Términos y Condiciones', ' y la ', 'Política de Privacidad', ' de Luxor, y que no resides ni te encuentras en un país o región sancionado.'],
    },
};

const ROW = 'flex h-16 w-full items-center gap-4 rounded-2xl border border-white/10 bg-transparent px-6 text-left text-white transition-colors enabled:hover:border-white/30 enabled:hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50';
const ACTION = 'flex h-16 w-full items-center justify-center rounded-2xl border border-white/10 text-white transition-colors hover:border-white/30 hover:bg-white/5';

const isReady = (w?: Wallet) =>
    w?.readyState === WalletReadyState.Installed || w?.readyState === WalletReadyState.Loadable;

const isPhone = () => /android|iphone|ipad|ipod/i.test(navigator.userAgent);

export function ConnectClient() {
    const locale = useLocale() === 'es' ? 'es' : 'en';
    const c = COPY[locale];
    const { wallets, wallet: selected, select, connect, connected, publicKey, disconnect } = useWallet();
    const [pending, setPending] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [installing, setInstalling] = useState<string | null>(null);
    const [phone, setPhone] = useState(false);
    // Only the browser knows which wallets are installed: the first render must match the server's, without them.
    const [mounted, setMounted] = useState(false);
    const [balance, setBalance] = useState<number | 'loading' | 'unavailable'>('loading');
    const stopListening = useRef<() => void>(() => {});
    const address = publicKey?.toBase58();

    useEffect(() => { setPhone(isPhone()); setMounted(true); }, []);
    useEffect(() => () => stopListening.current(), []);
    useEffect(() => {
        if (connected) { setPending(null); setError(null); setInstalling(null); }
    }, [connected]);

    useEffect(() => {
        if (!address) return;
        const abort = new AbortController();
        setBalance('loading');
        fetch(`/api/lxr-balance?owner=${address}`, { signal: abort.signal })
            .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
            .then((data) => setBalance(data.balance))
            .catch(() => { if (!abort.signal.aborted) setBalance('unavailable'); });
        return () => abort.abort();
    }, [address]);

    const choose = (app: Pick<App, 'label' | 'install' | 'mobile'>, wallet?: Wallet) => {
        setError(null);
        setInstalling(null);
        if (!wallet || !isReady(wallet)) {
            const target = isPhone() ? app.mobile?.(window.location.href, window.location.origin) : app.install;
            if (!target) return;
            window.open(target, '_blank', 'noopener,noreferrer');
            if (!isPhone()) setInstalling(app.label);
            return;
        }

        stopListening.current();
        const fail = () => { setPending(null); setError(app.label); };
        wallet.adapter.on('error', fail);
        stopListening.current = () => { wallet.adapter.off('error', fail); };
        setPending(app.label);
        // Selecting connects on its own; re-selecting the same wallet does nothing, so connect directly.
        if (selected?.adapter.name === wallet.adapter.name) connect().catch(fail);
        else select(wallet.adapter.name);
    };

    const row = (app: App, wallet?: Wallet) => {
        const icon = app.icon ?? wallet?.adapter.icon;
        const ready = isReady(wallet);
        const blocked = app.soon || (!ready && phone && !app.mobile);
        const hint = app.soon ? c.soon : ready ? '' : !phone ? c.install : app.mobile ? c.open : c.desktop;
        return (
            <button key={app.label} type="button" disabled={blocked} onClick={() => choose(app, wallet)} className={ROW}>
                {icon
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={icon} alt="" className="h-9 w-9 rounded-lg" />
                    : <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 font-semibold">{app.label[0]}</span>}
                <span className="font-medium">{app.label}</span>
                <span className="ml-auto text-xs text-white/40">
                    {pending === app.label
                        ? <span className="flex items-center gap-2"><Loader2 size={14} className="animate-spin" />{c.connecting}</span>
                        : hint}
                </span>
            </button>
        );
    };

    const detected = mounted ? wallets : [];
    const others = detected.filter((w) => isReady(w) && !APPS.some((a) => a.match.test(w.adapter.name)));

    return (
        <div className="-mt-16 flex min-h-screen flex-col items-center justify-center bg-black px-6 py-20">
            <BlueParticles />
            <div className="relative z-10 w-full max-w-md">
                <Link href="/" className="mb-10 inline-flex items-center gap-2 text-lg text-white/50 hover:text-white">
                    <ChevronLeft size={26} />{c.back}
                </Link>

                {connected && address ? (
                    <div className="flex flex-col gap-3 text-center">
                        <h1 className="text-3xl font-semibold text-white">{c.connected}</h1>
                        <p className="break-all font-mono text-sm text-white/50">{address}</p>
                        <div className="my-6">
                            <p className="text-sm text-white/50">{c.balance}</p>
                            <p className="mt-1 text-3xl font-semibold text-white">
                                {typeof balance === 'number'
                                    ? `${balance.toLocaleString(locale, { maximumFractionDigits: 4 })} LXR`
                                    : <span className="text-lg text-white/50">{balance === 'loading' ? c.loading : c.unavailable}</span>}
                            </p>
                        </div>
                        <a href={TOKEN_URL} target="_blank" rel="noopener noreferrer" className={ACTION}>{c.view}</a>
                        <Link href="/" className={ACTION}>{c.home}</Link>
                        <button type="button" onClick={() => disconnect().catch(console.error)} className="h-12 text-sm text-white/50 hover:text-white">{c.disconnect}</button>
                        <p className="text-xs text-white/40">{c.hidden}</p>
                    </div>
                ) : (
                    <>
                        <h1 className="text-center text-3xl font-semibold text-white">{c.title}</h1>
                        <p className="mb-10 mt-3 text-center text-lg text-white/50">{c.subtitle}</p>

                        <div className="flex flex-col gap-3">
                            {APPS.map((a) => row(a, detected.find((w) => a.match.test(w.adapter.name))))}
                            {others.map((w) => row({ label: w.adapter.name, match: /$^/ }, w))}
                        </div>

                        <p role="alert" className="mt-4 min-h-5 text-center text-sm text-red-400">
                            {error && c.failed.replace('{name}', error)}
                        </p>
                        {installing && (
                            <div className="mt-2 text-center text-sm text-white/70">
                                <p>{c.installHint.replace('{name}', installing)}</p>
                                <button type="button" onClick={() => window.location.reload()} className="mt-2 text-blue-500 underline">{c.reload}</button>
                            </div>
                        )}

                        <p className="mt-4 text-center text-xs leading-relaxed text-white/50">
                            {c.legal[0]}<Link href="/terms" className="text-blue-500 underline">{c.legal[1]}</Link>
                            {c.legal[2]}<Link href="/privacy" className="text-blue-500 underline">{c.legal[3]}</Link>{c.legal[4]}
                        </p>
                    </>
                )}
            </div>
        </div>
    );
}
