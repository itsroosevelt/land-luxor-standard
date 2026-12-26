'use client';

import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';

const COPY = {
    en: {
        eyebrow: 'Security and transparency',
        title: 'Built to be verified, not just trusted',
        cards: [
            { title: 'Squads multisig 4 of 6', desc: 'Every vault and every power over the token needs 4 of 6 signatures.', href: '/luxor#authorities' },
            { title: 'No freeze, no seizure', desc: 'Standard Token-2022 with no custom code: nobody can freeze or take tokens from your wallet.', href: '/luxor#authorities' },
            { title: 'Fair launch on Meteora', desc: 'Anti-sniper fee that starts high and decreases, scheduled opening and published liquidity lock.', href: '/luxor#launch-security' },
            { title: 'Live transparency', desc: 'Supply, vault balances and fee distribution read directly from the blockchain.', href: '/transparency' },
        ],
    },
    es: {
        eyebrow: 'Seguridad y transparencia',
        title: 'Hecho para verificarse, no solo para confiar',
        cards: [
            { title: 'Multisig de Squads 4 de 6', desc: 'Cada vault y cada poder sobre el token necesita 4 de 6 firmas.', href: '/luxor#authorities' },
            { title: 'Sin congelar ni quitar', desc: 'Token-2022 estándar sin código propio: nadie puede congelar ni quitar tokens de tu wallet.', href: '/luxor#authorities' },
            { title: 'Lanzamiento justo en Meteora', desc: 'Comisión anti-sniper que empieza alta y baja, apertura programada y bloqueo de liquidez publicado.', href: '/luxor#launch-security' },
            { title: 'Transparencia en vivo', desc: 'Supply, saldos de los vaults y reparto de comisiones leídos directamente de la blockchain.', href: '/transparency' },
        ],
    },
};

export function TrustSection() {
    const locale = useLocale();
    const c = COPY[locale === 'es' ? 'es' : 'en'];

    return (
        <section className="relative w-full bg-black px-6 py-16 md:py-24 lg:py-40">
            <div className="max-w-6xl mx-auto">
                <p className="text-sm md:text-base font-semibold uppercase tracking-[0.2em] text-white/60 mb-5 text-center">{c.eyebrow}</p>
                <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-white text-center mb-20 leading-[1.1]">{c.title}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-center">
                    {c.cards.map(({ title, desc, href }) => (
                        <Link key={title} href={href} className="group block rounded-3xl border border-white/10 bg-transparent px-6 py-10 transition-colors hover:border-white/25">
                            <h3 className="text-xl text-white font-semibold mb-3">{title}</h3>
                            <p className="text-sm text-zinc-400 leading-relaxed max-w-md mx-auto">{desc}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
