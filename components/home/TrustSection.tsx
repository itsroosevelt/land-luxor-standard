'use client';

import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Activity, KeyRound, ShieldCheck, ShieldOff } from 'lucide-react';

const COPY = {
    en: {
        eyebrow: 'Security and transparency',
        title: 'Built to be verified, not just trusted',
        cards: [
            { icon: KeyRound, title: 'Squads multisig 4 of 6', desc: 'Every vault and every power over the token needs 4 of 6 signatures.', href: '/luxor#authorities' },
            { icon: ShieldOff, title: 'No freeze, no seizure', desc: 'Standard Token-2022 with no custom code: nobody can freeze or take tokens from your wallet.', href: '/luxor#authorities' },
            { icon: ShieldCheck, title: 'Fair launch on Meteora', desc: 'Anti-sniper fee that starts high and decreases, scheduled opening and published liquidity lock.', href: '/luxor#launch-security' },
            { icon: Activity, title: 'Live transparency', desc: 'Supply, vault balances and fee distribution read directly from the blockchain.', href: '/transparency' },
        ],
        primary: 'View the LXR token',
        secondary: 'Live transparency',
    },
    es: {
        eyebrow: 'Seguridad y transparencia',
        title: 'Hecho para verificarse, no solo para confiar',
        cards: [
            { icon: KeyRound, title: 'Multisig de Squads 4 de 6', desc: 'Cada vault y cada poder sobre el token necesita 4 de 6 firmas.', href: '/luxor#authorities' },
            { icon: ShieldOff, title: 'Sin congelar ni quitar', desc: 'Token-2022 estándar sin código propio: nadie puede congelar ni quitar tokens de tu wallet.', href: '/luxor#authorities' },
            { icon: ShieldCheck, title: 'Lanzamiento justo en Meteora', desc: 'Comisión anti-sniper que empieza alta y baja, apertura programada y bloqueo de liquidez publicado.', href: '/luxor#launch-security' },
            { icon: Activity, title: 'Transparencia en vivo', desc: 'Supply, saldos de los vaults y reparto de comisiones leídos directamente de la blockchain.', href: '/transparency' },
        ],
        primary: 'Ver el token LXR',
        secondary: 'Transparencia en vivo',
    },
};

export function TrustSection() {
    const locale = useLocale();
    const c = COPY[locale === 'es' ? 'es' : 'en'];

    return (
        <section className="relative w-full bg-black px-4 sm:px-6 py-24 md:py-32 border-t border-white/5">
            <div className="max-w-6xl mx-auto">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-400 mb-4 text-center">{c.eyebrow}</p>
                <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white text-center mb-14 leading-[1.08]">{c.title}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {c.cards.map(({ icon: Icon, title, desc, href }) => (
                        <Link key={title} href={href} className="group p-6 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-blue-400/40 hover:bg-white/[0.05] transition-all">
                            <Icon size={22} className="text-blue-400 mb-5" />
                            <h3 className="text-white font-semibold mb-2">{title}</h3>
                            <p className="text-sm text-white/55 leading-relaxed font-light">{desc}</p>
                        </Link>
                    ))}
                </div>
                <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="/luxor" className="px-8 h-12 inline-flex items-center rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-200">{c.primary}</Link>
                    <Link href="/transparency" className="px-8 h-12 inline-flex items-center rounded-full border border-white/20 text-white text-sm hover:border-white/40">{c.secondary}</Link>
                </div>
            </div>
        </section>
    );
}
