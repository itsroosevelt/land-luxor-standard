'use client';

import Image from 'next/image';
import { useLocale } from 'next-intl';
import { ArrowUpRight, ShieldAlert, Wallet, ListChecks, Gift, Clock } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { RiskNotice } from '@/components/legal/RiskNotice';
import { AIRDROP, LINKS, LXR } from '@/lib/token/lxr';
import { XIcon, TelegramIcon } from '@/lib/social-icons';

const T = {
    en: {
        eyebrow: 'LXR community airdrop',
        title: 'Discover LXR with a community airdrop',
        subtitle: 'Part of the community vault (#3) will be distributed for free to people who want to try LXR inside the Luxor ecosystem. The airdrop runs on Streamflow, a public Solana distribution platform: you claim directly from your own wallet and this website never holds your keys.',
        status: { upcoming: 'Coming soon · not open yet', open: 'Open · claim now', closed: 'Closed' },
        claim: 'Claim on Streamflow',
        notOpen: 'The claim link will be published here and on our official X and Telegram the day it opens. Until then, any "airdrop" link you receive is fake.',
        facts: 'Campaign details',
        total: 'Total to distribute', perWallet: 'Per wallet', opens: 'Opens', closes: 'Closes', vault: 'Funded from (vault #3)', tba: 'To be announced',
        howTitle: 'How it works',
        steps: [
            { t: 'Check eligibility', d: 'The eligibility rules and the list of wallets are published before the airdrop opens. There is no purchase required.' },
            { t: 'Open the official link', d: 'Use only the Streamflow link shown on this page. It is also announced on our official X and Telegram.' },
            { t: 'Connect your wallet', d: 'Connect Phantom, Solflare or another Solana wallet on Streamflow. You will only sign the claim transaction.' },
            { t: 'Receive your LXR', d: 'The LXR arrives in your wallet. You pay only the small Solana network fee (and Streamflow\'s claim fee, if any, shown before you sign).' },
        ],
        rulesTitle: 'Rules',
        rules: [
            'One claim per person. Duplicate, bot or farmed wallets may be excluded before or after the snapshot.',
            'The tokens come from the multisig vault #3 (4 of 6 signatures). No new tokens are created for the airdrop.',
            'LXR has a 1% transfer fee (Token-2022). It may apply when the tokens are distributed or when you transfer them later.',
            'Not available to residents of sanctioned countries or to anyone where it would be illegal. You are responsible for your own taxes.',
            'Receiving LXR is not an investment and gives no right to profits, fees or Luxor Intelligence LLC. Its value can go to zero.',
            'Luxor may change, pause or cancel the airdrop before it opens if needed for legal or security reasons.',
        ],
        warnTitle: 'Never',
        warn: [
            'Share your seed phrase or private key. Streamflow and Luxor will never ask for it.',
            'Send SOL, USDC or LXR to "unlock" or "verify" an airdrop.',
            'Trust links sent by private message, ads or replies. Check that the domain is luxorstandard.com or app.streamflow.finance.',
        ],
        mint: 'Official LXR mint',
        follow: 'Follow the announcement',
        sheet: 'LXR technical sheet',
    },
    es: {
        eyebrow: 'Airdrop comunitario de LXR',
        title: 'Descubre LXR con un airdrop comunitario',
        subtitle: 'Parte del vault de la comunidad (#3) se repartirá gratis a quienes quieran probar LXR dentro del ecosistema Luxor. El airdrop se hace en Streamflow, una plataforma pública de distribución en Solana: reclamas directamente desde tu propia wallet y esta web nunca tiene tus claves.',
        status: { upcoming: 'Próximamente · aún no está abierto', open: 'Abierto · reclama ahora', closed: 'Cerrado' },
        claim: 'Reclamar en Streamflow',
        notOpen: 'El enlace para reclamar se publicará aquí y en nuestro X y Telegram oficiales el día que abra. Hasta entonces, cualquier enlace de "airdrop" que recibas es falso.',
        facts: 'Detalles de la campaña',
        total: 'Total a repartir', perWallet: 'Por wallet', opens: 'Abre', closes: 'Cierra', vault: 'Se financia desde (vault #3)', tba: 'Por anunciar',
        howTitle: 'Cómo funciona',
        steps: [
            { t: 'Revisa si eres elegible', d: 'Las reglas de elegibilidad y la lista de wallets se publican antes de abrir el airdrop. No hace falta comprar nada.' },
            { t: 'Abre el enlace oficial', d: 'Usa solo el enlace de Streamflow que aparece en esta página. También se anuncia en nuestro X y Telegram oficiales.' },
            { t: 'Conecta tu wallet', d: 'Conecta Phantom, Solflare u otra wallet de Solana en Streamflow. Solo firmarás la transacción para reclamar.' },
            { t: 'Recibe tus LXR', d: 'Los LXR llegan a tu wallet. Solo pagas la pequeña comisión de red de Solana (y la comisión de reclamo de Streamflow, si la hay, que verás antes de firmar).' },
        ],
        rulesTitle: 'Reglas',
        rules: [
            'Un reclamo por persona. Las wallets duplicadas, bots o de farming pueden excluirse antes o después de la foto (snapshot).',
            'Los tokens salen del vault #3 del multisig (4 de 6 firmas). No se crean tokens nuevos para el airdrop.',
            'LXR tiene una comisión de transferencia del 1% (Token-2022). Puede aplicarse al repartir los tokens o cuando los transfieras después.',
            'No disponible para residentes de países sancionados ni donde sea ilegal. Cada persona es responsable de sus propios impuestos.',
            'Recibir LXR no es una inversión y no da derecho a ganancias, comisiones ni a Luxor Intelligence LLC. Su valor puede llegar a cero.',
            'Luxor puede cambiar, pausar o cancelar el airdrop antes de abrirlo si hace falta por motivos legales o de seguridad.',
        ],
        warnTitle: 'Nunca',
        warn: [
            'Compartas tu frase semilla o clave privada. Ni Streamflow ni Luxor te la pedirán.',
            'Envíes SOL, USDC o LXR para "desbloquear" o "verificar" un airdrop.',
            'Confíes en enlaces enviados por privado, anuncios o respuestas. Revisa que el dominio sea luxorstandard.com o app.streamflow.finance.',
        ],
        mint: 'Mint oficial de LXR',
        follow: 'Sigue el anuncio',
        sheet: 'Ficha técnica de LXR',
    },
};

export default function AirdropClient() {
    const locale = useLocale();
    const t = T[locale === 'es' ? 'es' : 'en'];
    const nf = (n: number) => n.toLocaleString(locale === 'es' ? 'es-ES' : 'en-US');
    const df = (iso: string) => new Date(iso).toLocaleString(locale === 'es' ? 'es-ES' : 'en-US', { dateStyle: 'long', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';
    const open = AIRDROP.status === 'open' && !!AIRDROP.claimUrl;
    const badge = AIRDROP.status === 'open' ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300'
        : AIRDROP.status === 'closed' ? 'border-white/20 bg-white/5 text-white/50' : 'border-amber-400/30 bg-amber-400/10 text-amber-300';

    const facts: [string, string][] = [
        [t.total, AIRDROP.amountTotal ? `${nf(AIRDROP.amountTotal)} LXR` : t.tba],
        [t.perWallet, AIRDROP.perWallet ? `${nf(AIRDROP.perWallet)} LXR` : t.tba],
        [t.opens, AIRDROP.opensAt ? df(AIRDROP.opensAt) : t.tba],
        [t.closes, AIRDROP.closesAt ? df(AIRDROP.closesAt) : t.tba],
    ];
    const stepIcons = [ListChecks, ArrowUpRight, Wallet, Gift];

    return (
        <main className="relative min-h-screen bg-black text-white font-sans overflow-hidden">
            <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.14)_0%,rgba(59,130,246,0.12)_40%,transparent_70%)]" />

            <section className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-32 pb-14 text-center">
                <Image src="/assets/icons/luxor-logo.png" alt="Luxor Standard" width={96} height={96} priority className="mx-auto mb-8 rounded-full shadow-[0_0_80px_rgba(236,72,153,0.3)]" />
                <p className="text-[11px] uppercase tracking-[0.3em] text-pink-300/80 mb-5">{t.eyebrow}</p>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight leading-[1.05]">{t.title}</h1>
                <p className="mt-6 text-white/55 text-base md:text-lg font-light max-w-3xl mx-auto leading-relaxed">{t.subtitle}</p>
                <div className="mt-8 flex flex-col items-center gap-5">
                    <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[11px] font-semibold uppercase tracking-widest ${badge}`}>
                        <Clock size={13} /> {t.status[AIRDROP.status]}
                    </span>
                    {open ? (
                        <a href={AIRDROP.claimUrl!} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-zinc-200 transition-colors">
                            {t.claim} <ArrowUpRight size={16} />
                        </a>
                    ) : (
                        <p className="max-w-xl text-sm text-white/50">{t.notOpen}</p>
                    )}
                </div>
            </section>

            <section className="relative max-w-5xl mx-auto px-4 sm:px-6 pb-12">
                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
                    <h2 className="text-lg font-medium mb-5">{t.facts}</h2>
                    <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {facts.map(([k, v]) => (
                            <div key={k} className="rounded-2xl bg-black/40 border border-white/5 p-4">
                                <dt className="text-[10px] uppercase tracking-widest text-white/40 mb-1">{k}</dt>
                                <dd className="text-sm">{v}</dd>
                            </div>
                        ))}
                    </dl>
                    <div className="mt-4 rounded-2xl bg-black/40 border border-white/5 p-4">
                        <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">{t.vault}</div>
                        <a href={LINKS.solscanAccount(AIRDROP.fundingVault)} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-blue-300 hover:text-blue-200 break-all">{AIRDROP.fundingVault}</a>
                    </div>
                </div>
            </section>

            <section className="relative max-w-5xl mx-auto px-4 sm:px-6 pb-12">
                <h2 className="text-2xl font-medium mb-6">{t.howTitle}</h2>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {t.steps.map((s, i) => {
                        const Icon = stepIcons[i];
                        return (
                            <li key={s.t} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 flex gap-4">
                                <div className="shrink-0 w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-pink-300"><Icon size={20} /></div>
                                <div>
                                    <div className="text-xs text-white/40 mb-1">{String(i + 1).padStart(2, '0')}</div>
                                    <h3 className="font-medium mb-1.5">{s.t}</h3>
                                    <p className="text-sm text-white/55 leading-relaxed">{s.d}</p>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </section>

            <section className="relative max-w-5xl mx-auto px-4 sm:px-6 pb-12 grid grid-cols-1 lg:grid-cols-5 gap-4">
                <div className="lg:col-span-3 rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
                    <h2 className="text-lg font-medium mb-4">{t.rulesTitle}</h2>
                    <ul className="space-y-3 list-disc pl-5 text-sm text-white/60 leading-relaxed">{t.rules.map((r) => <li key={r}>{r}</li>)}</ul>
                </div>
                <div className="lg:col-span-2 rounded-3xl border border-red-400/20 bg-red-500/[0.05] p-6 md:p-8">
                    <div className="flex items-center gap-2 mb-4"><ShieldAlert size={20} className="text-red-300" /><h2 className="text-lg font-medium">{t.warnTitle}</h2></div>
                    <ul className="space-y-3 list-disc pl-5 text-sm text-white/60 leading-relaxed">{t.warn.map((r) => <li key={r}>{r}</li>)}</ul>
                    <div className="mt-6 rounded-2xl bg-black/40 border border-white/10 p-4">
                        <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">{t.mint}</div>
                        <code className="font-mono text-xs text-emerald-200 break-all">{LXR.mint}</code>
                    </div>
                </div>
            </section>

            <section className="relative max-w-5xl mx-auto px-4 sm:px-6 pb-24">
                <div className="flex flex-wrap items-center gap-3">
                    <span className="text-sm text-white/50 mr-2">{t.follow}:</span>
                    <a href="https://x.com/luxor_standard" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 hover:border-white/40 text-sm"><XIcon size={14} /> X</a>
                    <a href="https://t.me/luxorstandard" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 hover:border-[#229ED9]/60 text-sm"><TelegramIcon size={15} className="text-[#229ED9]" /> Telegram</a>
                    <Link href="/luxor" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-zinc-200">{t.sheet}</Link>
                </div>
                <RiskNotice className="mt-16" />
            </section>
        </main>
    );
}
