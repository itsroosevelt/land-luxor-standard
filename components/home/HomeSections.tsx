'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import {
    ArrowRight, ArrowUpRight, BadgePercent, Check, Copy, Cpu, Glasses, KeyRound, Layers, Plus,
    ShoppingBag, Sparkles, Store, Wallet, Zap,
} from 'lucide-react';
import { Link } from '@/i18n/routing';
import { LXR, SQUADS } from '@/lib/token/lxr';

type Lang = 'en' | 'es';
const useLang = (): Lang => (useLocale() === 'es' ? 'es' : 'en');
const fmt = (n: number, lang: Lang) => n.toLocaleString(lang === 'es' ? 'es-ES' : 'en-US');

const reveal = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.6, ease: 'easeOut' },
} as const;

function Eyebrow({ children }: { children: React.ReactNode }) {
    return <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-400 mb-4">{children}</p>;
}

function SectionTitle({ eyebrow, title, intro, center = false }: { eyebrow: string; title: string; intro?: string; center?: boolean }) {
    return (
        <motion.div {...reveal} className={center ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white leading-[1.08]">{title}</h2>
            {intro && <p className="mt-5 text-base md:text-lg text-white/60 leading-relaxed">{intro}</p>}
        </motion.div>
    );
}

/* ------------------------------------------------------------------ */
/* 1. Key facts                                                        */
/* ------------------------------------------------------------------ */

export function FactsStrip() {
    const lang = useLang();
    const facts = lang === 'es'
        ? [
            ['Red', 'Solana · Token-2022'],
            ['Supply inicial', `${fmt(LXR.initialSupply, lang)} LXR`],
            ['Comisión de transferencia', `${LXR.transferFeeBps / 100}% (tope ${LXR.transferFeeMaxCommitmentBps / 100}%)`],
            ['Control', `Multisig Squads ${SQUADS.threshold} de ${SQUADS.members}`],
            ['Lanzamiento', 'Enero de 2027 · Meteora'],
        ]
        : [
            ['Network', 'Solana · Token-2022'],
            ['Initial supply', `${fmt(LXR.initialSupply, lang)} LXR`],
            ['Transfer fee', `${LXR.transferFeeBps / 100}% (cap ${LXR.transferFeeMaxCommitmentBps / 100}%)`],
            ['Control', `Squads multisig ${SQUADS.threshold} of ${SQUADS.members}`],
            ['Launch', 'January 2027 · Meteora'],
        ];
    return (
        <section className="relative z-10 w-full bg-black px-4 sm:px-6 -mt-px">
            <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-5 border-y border-white/10">
                {facts.map(([k, v], i) => (
                    <div key={k} className={`py-6 px-4 md:px-6 ${i > 0 ? 'md:border-l border-white/10' : ''} ${i % 2 === 1 ? 'border-l border-white/10 md:border-l' : ''} ${i >= 2 ? 'border-t md:border-t-0 border-white/10' : ''}`}>
                        <div className="text-[11px] uppercase tracking-[0.14em] text-white/40 mb-1.5">{k}</div>
                        <div className="text-sm md:text-[15px] font-semibold text-white">{v}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* 2. What is LXR                                                      */
/* ------------------------------------------------------------------ */

export function WhatIsSection() {
    const lang = useLang();
    const c = lang === 'es'
        ? {
            eyebrow: 'Qué es LXR',
            title: 'Un token para usar todo el ecosistema Luxor',
            p: [
                'Luxor Standard (LXR) es el token de utilidad de Luxor Intelligence. Sirve para pagar y acceder a los productos del ecosistema: Roosevelt Super Intelligence, Royalty, Sterling Pay y las gafas RSI.',
                'Es un token Token-2022 estándar en Solana, sin código propio y sin autoridad de congelamiento. Cada poder sobre el token está en un multisig de Squads que necesita 4 de 6 firmas.',
            ],
            points: ['Precios en dólares dentro de las apps', 'Gas pagado por Luxor para sus usuarios', 'Datos verificables on-chain en tiempo real'],
            cta: 'Ver la ficha técnica',
        }
        : {
            eyebrow: 'What LXR is',
            title: 'One token to use the whole Luxor ecosystem',
            p: [
                'Luxor Standard (LXR) is the utility token of Luxor Intelligence. It is used to pay for and access the products of the ecosystem: Roosevelt Super Intelligence, Royalty, Sterling Pay and RSI Glasses.',
                'It is a standard Token-2022 token on Solana, with no custom code and no freeze authority. Every power over the token sits in a Squads multisig that needs 4 of 6 signatures.',
            ],
            points: ['Dollar prices inside the apps', 'Gas paid by Luxor for its users', 'On-chain data you can verify in real time'],
            cta: 'View the technical sheet',
        };
    return (
        <section className="w-full bg-black px-4 sm:px-6 py-24 md:py-32">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
                <div>
                    <SectionTitle eyebrow={c.eyebrow} title={c.title} />
                    <motion.div {...reveal} className="mt-6 space-y-5 text-white/65 leading-relaxed">
                        {c.p.map((t) => <p key={t}>{t}</p>)}
                    </motion.div>
                    <motion.ul {...reveal} className="mt-8 space-y-3">
                        {c.points.map((t) => (
                            <li key={t} className="flex items-center gap-3 text-white/85">
                                <span className="w-6 h-6 rounded-full bg-blue-500/15 border border-blue-400/30 flex items-center justify-center"><Check size={13} className="text-blue-300" /></span>
                                <span className="font-medium">{t}</span>
                            </li>
                        ))}
                    </motion.ul>
                    <motion.div {...reveal} className="mt-10">
                        <Link href="/luxor" className="inline-flex items-center gap-2 px-7 h-12 rounded-full bg-white text-black text-sm font-semibold hover:bg-zinc-200 transition-colors">
                            {c.cta} <ArrowRight size={16} />
                        </Link>
                    </motion.div>
                </div>
                <motion.div {...reveal} className="relative aspect-square max-w-[520px] w-full mx-auto">
                    <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-blue-950/60 via-black to-fuchsia-950/40 border border-white/10" />
                    <div className="absolute inset-10 rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.35)_0%,rgba(236,72,153,0.12)_45%,transparent_70%)] blur-2xl" />
                    <Image src="/assets/icons/luxor-logo.webp" alt="Luxor Standard" fill sizes="(max-width: 1024px) 90vw, 520px" className="object-contain p-12 mix-blend-screen" />
                    <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-2xl bg-black/60 backdrop-blur border border-white/10 px-5 py-4">
                        <div>
                            <div className="text-[11px] uppercase tracking-[0.14em] text-white/40">Token</div>
                            <div className="text-white font-semibold">Luxor Standard · $LXR</div>
                        </div>
                        <Image src="/assets/icons/luxor-logo.png" alt="" width={40} height={40} className="rounded-full" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* 3. Ecosystem                                                        */
/* ------------------------------------------------------------------ */

export function EcosystemSection() {
    const lang = useLang();
    const dev = lang === 'es' ? 'En desarrollo' : 'In development';
    const c = lang === 'es'
        ? { eyebrow: 'El ecosistema', title: 'Dónde se usa LXR', intro: 'Productos de Luxor Intelligence que aceptan LXR como medio de pago y de acceso. Varios siguen en desarrollo y sus fechas pueden cambiar.', open: 'Ver más' }
        : { eyebrow: 'The ecosystem', title: 'Where LXR is used', intro: 'Luxor Intelligence products that accept LXR for payment and access. Several are still in development and their dates may change.', open: 'Learn more' };
    const items = [
        { icon: Cpu, name: 'Roosevelt Super Intelligence', tag: 'RSI', href: 'https://www.byroosevelt.com/', external: true, status: lang === 'es' ? 'Disponible' : 'Available', live: true,
          desc: lang === 'es' ? 'Superinteligencia para personas y empresas: análisis, automatización y agentes que trabajan por ti.' : 'Super intelligence for people and businesses: analysis, automation and agents that work for you.' },
        { icon: Wallet, name: 'Royalty', tag: lang === 'es' ? 'Wallet y app financiera' : 'Wallet & financial app', href: '/coming-soon', status: dev,
          desc: lang === 'es' ? 'Wallet y app financiera cripto para guardar, enviar y pagar con LXR y otros activos. Tú controlas tus claves.' : 'Crypto wallet and financial app to store, send and pay with LXR and other assets. You keep your keys.' },
        { icon: Store, name: 'Sterling Pay', tag: lang === 'es' ? 'Pagos · POS · Lanzador' : 'Payments · POS · Launcher', href: '/sterling-pay', status: dev,
          desc: lang === 'es' ? 'Pasarela de pagos cripto con POS para comercios, seguridad multisig y lanzador de tokens en Solana.' : 'Crypto payment gateway with POS for merchants, multisig security and a token launcher on Solana.' },
        { icon: Glasses, name: lang === 'es' ? 'Gafas RSI' : 'RSI Glasses', tag: 'Hardware', href: '/intelligent-glasses', status: dev,
          desc: lang === 'es' ? 'Gafas inteligentes conectadas a Roosevelt Super Intelligence, con pagos en LXR.' : 'Smart glasses connected to Roosevelt Super Intelligence, with payments in LXR.' },
    ];
    return (
        <section className="w-full bg-black px-4 sm:px-6 py-24 md:py-32 border-t border-white/5">
            <div className="max-w-6xl mx-auto">
                <SectionTitle eyebrow={c.eyebrow} title={c.title} intro={c.intro} />
                <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {items.map(({ icon: Icon, name, tag, href, external, status, live, desc }) => {
                        const inner = (
                            <>
                                <div className="flex items-start justify-between gap-4 mb-8">
                                    <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-blue-300"><Icon size={22} /></div>
                                    <span className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${live ? 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10' : 'text-white/55 border-white/15 bg-white/5'}`}>{status}</span>
                                </div>
                                <h3 className="text-xl md:text-2xl font-semibold text-white">{name}</h3>
                                <p className="text-sm text-blue-300/80 font-medium mt-1">{tag}</p>
                                <p className="mt-4 text-white/60 leading-relaxed">{desc}</p>
                                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white/70 group-hover:text-white">{c.open} <ArrowUpRight size={15} /></span>
                            </>
                        );
                        const cls = 'group block p-7 md:p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-white/25 hover:bg-white/[0.05] transition-all';
                        return external
                            ? <a key={name} href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
                            : <Link key={name} href={href} className={cls}>{inner}</Link>;
                    })}
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* 4. Utility                                                          */
/* ------------------------------------------------------------------ */

export function UtilitySection() {
    const lang = useLang();
    const c = lang === 'es'
        ? {
            eyebrow: 'Utilidad', title: 'Qué puedes hacer con LXR',
            items: [
                { icon: ShoppingBag, t: 'Pagar servicios', d: 'Paga Roosevelt Super Intelligence, Royalty y Sterling Pay con LXR, con precios en dólares.' },
                { icon: Zap, t: 'Sin preocuparte por el gas', d: 'Dentro de las apps de Luxor, el gas de Solana lo paga Luxor. Solo necesitas LXR.' },
                { icon: BadgePercent, t: 'Descuentos para holders', d: 'Precios más eficientes y beneficios por usar LXR en lugar de otros medios de pago.' },
                { icon: KeyRound, t: 'Acceso prioritario', d: 'Prioridad y acceso anticipado a nuevas funciones y productos del ecosistema.' },
                { icon: Store, t: 'Cobrar en tu negocio', d: 'Acepta LXR y otros activos con el POS de Sterling Pay cuando esté disponible.' },
                { icon: Layers, t: 'Un solo token para todo', d: 'La misma cuenta de LXR conecta todas las aplicaciones y servicios de Luxor.' },
            ],
            note: 'LXR es un token de utilidad. No da derecho a ganancias, comisiones ni participación en Luxor Intelligence LLC.',
        }
        : {
            eyebrow: 'Utility', title: 'What you can do with LXR',
            items: [
                { icon: ShoppingBag, t: 'Pay for services', d: 'Pay for Roosevelt Super Intelligence, Royalty and Sterling Pay with LXR, with prices in dollars.' },
                { icon: Zap, t: 'No gas to worry about', d: 'Inside Luxor apps, Solana gas is paid by Luxor. You only need LXR.' },
                { icon: BadgePercent, t: 'Holder discounts', d: 'More efficient prices and benefits for using LXR instead of other payment methods.' },
                { icon: KeyRound, t: 'Priority access', d: 'Priority and early access to new features and products of the ecosystem.' },
                { icon: Store, t: 'Get paid in your business', d: 'Accept LXR and other assets with the Sterling Pay POS once it is available.' },
                { icon: Layers, t: 'One token for everything', d: 'The same LXR account connects every Luxor application and service.' },
            ],
            note: 'LXR is a utility token. It gives no right to profits, fees or ownership in Luxor Intelligence LLC.',
        };
    return (
        <section className="w-full bg-black px-4 sm:px-6 py-24 md:py-32 border-t border-white/5">
            <div className="max-w-6xl mx-auto">
                <SectionTitle eyebrow={c.eyebrow} title={c.title} />
                <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px rounded-3xl overflow-hidden border border-white/10 bg-white/10">
                    {c.items.map(({ icon: Icon, t, d }) => (
                        <motion.div key={t} {...reveal} className="bg-black p-7 md:p-8">
                            <Icon size={22} className="text-blue-400 mb-6" />
                            <h3 className="text-lg font-semibold text-white mb-2">{t}</h3>
                            <p className="text-sm text-white/55 leading-relaxed">{d}</p>
                        </motion.div>
                    ))}
                </div>
                <p className="mt-6 text-xs text-white/40">{c.note}</p>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* 5. How to get LXR                                                   */
/* ------------------------------------------------------------------ */

export function HowToGetSection() {
    const lang = useLang();
    const [copied, setCopied] = useState(false);
    const c = lang === 'es'
        ? {
            eyebrow: 'Cómo conseguir LXR', title: 'Tres pasos, desde tu propia wallet',
            steps: [
                { t: 'Crea una wallet de Solana', d: 'Phantom, Solflare o Royalty cuando esté disponible. Guarda tu frase semilla fuera de línea y no la compartas nunca.' },
                { t: 'Consigue USDC o SOL', d: 'Compra USDC o SOL en un exchange y envíalos a tu wallet. El pool oficial es LXR/USDC.' },
                { t: 'Cambia por LXR', d: 'Cuando abra el pool en Meteora (enero de 2027), cambia en Meteora o Jupiter. Revisa siempre la dirección del mint.' },
            ],
            mint: 'Dirección oficial del mint', copy: 'Copiar', copied: 'Copiado', airdrop: 'Airdrop comunitario', airdropDesc: 'También puedes recibir LXR gratis en el airdrop comunitario en Streamflow.',
        }
        : {
            eyebrow: 'How to get LXR', title: 'Three steps, from your own wallet',
            steps: [
                { t: 'Create a Solana wallet', d: 'Phantom, Solflare or Royalty once available. Keep your seed phrase offline and never share it.' },
                { t: 'Get USDC or SOL', d: 'Buy USDC or SOL on an exchange and send it to your wallet. The official pool is LXR/USDC.' },
                { t: 'Swap for LXR', d: 'When the Meteora pool opens (January 2027), swap on Meteora or Jupiter. Always check the mint address.' },
            ],
            mint: 'Official mint address', copy: 'Copy', copied: 'Copied', airdrop: 'Community airdrop', airdropDesc: 'You can also receive LXR for free in the community airdrop on Streamflow.',
        };
    const copy = () => {
        navigator.clipboard.writeText(LXR.mint).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }).catch(() => {});
    };
    return (
        <section className="w-full bg-black px-4 sm:px-6 py-24 md:py-32 border-t border-white/5">
            <div className="max-w-6xl mx-auto">
                <SectionTitle eyebrow={c.eyebrow} title={c.title} />
                <ol className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {c.steps.map((s, i) => (
                        <motion.li key={s.t} {...reveal} className="relative p-7 md:p-8 rounded-3xl bg-white/[0.03] border border-white/10">
                            <span className="text-5xl font-semibold text-white/10 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                            <h3 className="mt-4 text-lg font-semibold text-white">{s.t}</h3>
                            <p className="mt-2 text-sm text-white/55 leading-relaxed">{s.d}</p>
                        </motion.li>
                    ))}
                </ol>
                <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div className="lg:col-span-2 p-6 md:p-7 rounded-3xl bg-emerald-400/[0.04] border border-emerald-400/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="min-w-0">
                            <div className="text-[11px] uppercase tracking-[0.14em] text-emerald-300/80 mb-1.5">{c.mint}</div>
                            <code className="font-mono text-sm text-white break-all">{LXR.mint}</code>
                        </div>
                        <button type="button" onClick={copy} className="shrink-0 inline-flex items-center gap-2 px-5 h-11 rounded-full border border-white/15 hover:border-white/40 text-sm font-semibold text-white">
                            {copied ? <Check size={15} className="text-emerald-300" /> : <Copy size={15} />} {copied ? c.copied : c.copy}
                        </button>
                    </div>
                    <Link href="/airdrop" className="group p-6 md:p-7 rounded-3xl bg-pink-500/[0.05] border border-pink-400/20 hover:border-pink-400/40 transition-colors">
                        <div className="flex items-center justify-between">
                            <span className="text-white font-semibold">{c.airdrop}</span>
                            <ArrowUpRight size={16} className="text-pink-300" />
                        </div>
                        <p className="mt-2 text-sm text-white/55">{c.airdropDesc}</p>
                    </Link>
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* 6. Future modules                                                   */
/* ------------------------------------------------------------------ */

export function FutureSection() {
    const lang = useLang();
    const design = lang === 'es' ? 'En diseño' : 'In design';
    const c = lang === 'es'
        ? { eyebrow: 'Lo que viene', title: 'Módulos futuros del ecosistema', intro: 'Ninguno de estos tokens existe todavía. Se lanzarán solo con diseño final, revisión legal y auditoría. Cualquier token con estos nombres hoy es falso.', roadmap: 'Ver la hoja de ruta' }
        : { eyebrow: 'What comes next', title: 'Future modules of the ecosystem', intro: 'None of these tokens exists yet. They will only launch with a final design, legal review and an audit. Any token using these names today is fake.', roadmap: 'View the roadmap' };
    const items = [
        { name: 'Luxor Origin', sym: 'LXRO', href: '/lux-origin', d: lang === 'es' ? 'Token futuro del ecosistema, independiente de LXR.' : 'Future token of the ecosystem, separate from LXR.' },
        { name: 'Excelsior', sym: 'XLS', href: '/excelsior', d: lang === 'es' ? 'Módulo bloqueado; recibe el 30% de las comisiones de LXR.' : 'Locked module; receives 30% of LXR fees.' },
        { name: 'Stablecoin', sym: 'USDX', href: '/stablecoin', d: lang === 'es' ? 'Stablecoin prevista; su reserva recibe el 30% de las comisiones.' : 'Planned stablecoin; its reserve receives 30% of fees.' },
    ];
    return (
        <section className="w-full bg-black px-4 sm:px-6 py-24 md:py-32 border-t border-white/5">
            <div className="max-w-6xl mx-auto">
                <SectionTitle eyebrow={c.eyebrow} title={c.title} intro={c.intro} />
                <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {items.map((m) => (
                        <Link key={m.sym} href={m.href} className="group p-7 rounded-3xl bg-white/[0.02] border border-dashed border-white/15 hover:border-white/30 transition-colors">
                            <div className="flex items-center justify-between mb-6">
                                <span className="text-sm font-mono text-white/40">${m.sym}</span>
                                <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-300/90">{design}</span>
                            </div>
                            <h3 className="text-xl font-semibold text-white">{m.name}</h3>
                            <p className="mt-2 text-sm text-white/55 leading-relaxed">{m.d}</p>
                        </Link>
                    ))}
                </div>
                <Link href="/roadmap" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white">
                    {c.roadmap} <ArrowRight size={15} />
                </Link>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* 7. FAQ                                                              */
/* ------------------------------------------------------------------ */

export function FaqSection() {
    const lang = useLang();
    const c = lang === 'es'
        ? {
            eyebrow: 'Preguntas frecuentes', title: 'Lo esencial antes de empezar',
            items: [
                ['¿LXR es una inversión?', 'No. LXR es un token de utilidad para usar los productos de Luxor. No da derecho a ganancias, dividendos ni comisiones, y su precio puede subir, bajar o llegar a cero.'],
                ['¿Cuándo se puede comprar?', 'El pool oficial LXR/USDC en Meteora está previsto para el lanzamiento de enero de 2027. Antes de esa fecha no existe un pool oficial: cualquier otro es falso.'],
                ['¿Qué es la comisión del 1%?', 'Cada transferencia de LXR paga un 1% que cobra el vault #7 del multisig. Luego se reparte 30% a la reserva de USDX, 30% al vault Excelsior y 40% al fundador. El tope público es 2%.'],
                ['¿Pueden congelar o quitarme mis LXR?', 'No. El token no tiene autoridad de congelamiento ni código propio. Nadie puede congelar ni mover tokens de tu wallet.'],
                ['¿Quién controla el token?', `Un multisig de Squads con ${SQUADS.threshold} de ${SQUADS.members} firmas controla la emisión, la metadata y la comisión. Todo es verificable on-chain.`],
                ['¿Hubo una venta privada?', 'Sí. La venta privada la gestionó directamente la empresa del 15 de mayo al 31 de octubre de 2026 y ya está cerrada. No hay preventa abierta.'],
            ],
        }
        : {
            eyebrow: 'FAQ', title: 'The essentials before you start',
            items: [
                ['Is LXR an investment?', 'No. LXR is a utility token for using Luxor products. It gives no right to profits, dividends or fees, and its price can go up, down or to zero.'],
                ['When can I buy it?', 'The official LXR/USDC pool on Meteora is planned for the January 2027 launch. Before that date there is no official pool: any other one is fake.'],
                ['What is the 1% fee?', 'Every LXR transfer pays 1%, collected by multisig vault #7. It is then split 30% to the USDX reserve, 30% to the Excelsior vault and 40% to the founder. The public cap is 2%.'],
                ['Can my LXR be frozen or taken?', 'No. The token has no freeze authority and no custom code. Nobody can freeze or move tokens from your wallet.'],
                ['Who controls the token?', `A Squads multisig with ${SQUADS.threshold} of ${SQUADS.members} signatures controls emission, metadata and the fee. Everything is verifiable on-chain.`],
                ['Was there a private sale?', 'Yes. The private sale was run directly by the company from May 15 to October 31, 2026 and is closed. There is no open presale.'],
            ],
        };
    return (
        <section className="w-full bg-black px-4 sm:px-6 py-24 md:py-32 border-t border-white/5">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
                <SectionTitle eyebrow={c.eyebrow} title={c.title} />
                <div className="lg:col-span-2 divide-y divide-white/10 border-y border-white/10">
                    {c.items.map(([q, a]) => (
                        <details key={q} className="group py-5">
                            <summary className="flex items-center justify-between gap-6 cursor-pointer list-none text-white font-semibold text-base md:text-lg">
                                {q}
                                <Plus size={18} className="shrink-0 text-white/50 transition-transform group-open:rotate-45" />
                            </summary>
                            <p className="mt-3 text-white/60 leading-relaxed pr-10">{a}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* 8. Final call to action                                             */
/* ------------------------------------------------------------------ */

export function FinalCta() {
    const lang = useLang();
    const c = lang === 'es'
        ? { title: 'LXR se lanza en enero de 2027', desc: 'Sigue el lanzamiento en los canales oficiales, revisa la dirección del token y comprueba los datos on-chain en vivo.', a: 'Únete a la comunidad', b: 'Ver el token LXR', c: 'Transparencia en vivo' }
        : { title: 'LXR launches in January 2027', desc: 'Follow the launch on the official channels, check the token address and verify the live on-chain data.', a: 'Join the community', b: 'View the LXR token', c: 'Live transparency' };
    return (
        <section className="relative w-full bg-black px-4 sm:px-6 py-28 md:py-40 border-t border-white/5 overflow-hidden">
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.16)_0%,rgba(236,72,153,0.08)_40%,transparent_70%)]" />
            <motion.div {...reveal} className="relative max-w-3xl mx-auto text-center">
                <Image src="/assets/icons/luxor-logo.png" alt="Luxor Standard" width={120} height={120} className="mx-auto mb-10 rounded-full shadow-[0_0_80px_rgba(99,102,241,0.35)]" />
                <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white">{c.title}</h2>
                <p className="mt-6 text-lg text-white/60 leading-relaxed">{c.desc}</p>
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <Link href="/community" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 h-12 rounded-full bg-white text-black text-sm font-semibold hover:bg-zinc-200">
                        <Sparkles size={16} /> {c.a}
                    </Link>
                    <Link href="/luxor" className="w-full sm:w-auto inline-flex items-center justify-center px-8 h-12 rounded-full border border-white/20 text-white text-sm font-semibold hover:border-white/50">{c.b}</Link>
                    <Link href="/transparency" className="w-full sm:w-auto inline-flex items-center justify-center px-8 h-12 rounded-full border border-white/20 text-white text-sm font-semibold hover:border-white/50">{c.c}</Link>
                </div>
            </motion.div>
        </section>
    );
}
