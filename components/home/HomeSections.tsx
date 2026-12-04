'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { motion, PanInfo, useAnimationFrame, useMotionValue, useTransform, MotionValue } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Copy, Cpu, Glasses, Plus, Store, Wallet } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { LXR, SQUADS } from '@/lib/token/lxr';
import { getEcosystemAssets, type EcosystemAsset } from '@/lib/ecosystem';
import { PingPongVideo } from './PingPongVideo';

type Lang = 'en' | 'es';
const useLang = (): Lang => (useLocale() === 'es' ? 'es' : 'en');
const fmt = (n: number, lang: Lang) => n.toLocaleString(lang === 'es' ? 'es-ES' : 'en-US');

const reveal = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-100px' },
    transition: { duration: 0.8, ease: 'easeOut' },
} as const;

const EYEBROW = 'text-xs font-semibold uppercase tracking-[0.2em] text-white/40 mb-4 block';
const H2 = 'text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-white';
const BODY = 'text-base leading-relaxed text-zinc-400';

/* ------------------------------------------------------------------ */
/* Split section: text on one side, full-bleed media on the other      */
/* ------------------------------------------------------------------ */

function Split({ reverse = false, media, children }: { reverse?: boolean; media: React.ReactNode; children: React.ReactNode }) {
    return (
        <section className={`w-full flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} bg-black`}>
            <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 py-16 lg:py-24 md:px-16 lg:px-24 text-white">
                <motion.div {...reveal}>{children}</motion.div>
            </div>
            <div className="w-full lg:w-1/2 relative min-h-[50vh] lg:min-h-[640px] flex items-stretch overflow-hidden">{media}</div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* Key facts                                                           */
/* ------------------------------------------------------------------ */

export function FactsStrip() {
    const lang = useLang();
    const facts = lang === 'es'
        ? [
            ['Red', 'Solana'],
            ['Supply inicial', fmt(LXR.initialSupply, lang)],
            ['Comisión', `${LXR.transferFeeBps / 100}%`],
            ['Multisig', `${SQUADS.threshold} de ${SQUADS.members}`],
            ['Lanzamiento', 'Enero 2027'],
        ]
        : [
            ['Network', 'Solana'],
            ['Initial supply', fmt(LXR.initialSupply, lang)],
            ['Transfer fee', `${LXR.transferFeeBps / 100}%`],
            ['Multisig', `${SQUADS.threshold} of ${SQUADS.members}`],
            ['Launch', 'January 2027'],
        ];
    return (
        <section className="w-full bg-black px-6 py-16 md:py-20">
            <motion.dl {...reveal} className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-y-10 gap-x-6 text-center">
                {facts.map(([k, v]) => (
                    <div key={k}>
                        <dd className="text-2xl md:text-3xl font-semibold tracking-tight text-white tabular-nums">{v}</dd>
                        <dt className="mt-2 text-xs uppercase tracking-[0.18em] text-white/40">{k}</dt>
                    </div>
                ))}
            </motion.dl>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* What is LXR                                                         */
/* ------------------------------------------------------------------ */

export function WhatIsSection() {
    const lang = useLang();
    const c = lang === 'es'
        ? {
            eyebrow: 'Qué es LXR',
            title: 'Un token para usar todo el ecosistema Luxor',
            p: [
                'Luxor Standard (LXR) es el token de utilidad de Luxor Intelligence: la llave de acceso a sus productos y el medio de pago dentro de ellos.',
                'Con LXR usas Roosevelt Super Intelligence, Royalty, Sterling Pay y las gafas RSI, con precios en dólares y sin preocuparte por el gas, que lo paga Luxor por sus usuarios.',
                'Es un token Token-2022 estándar en Solana, sin código propio y sin autoridad de congelamiento. Cada poder sobre el token está en un multisig de Squads de 4 de 6 firmas.',
            ],
            cta: 'Ver la ficha técnica',
        }
        : {
            eyebrow: 'What LXR is',
            title: 'One token to use the whole Luxor ecosystem',
            p: [
                'Luxor Standard (LXR) is the utility token of Luxor Intelligence: the key to its products and the way to pay inside them.',
                'With LXR you use Roosevelt Super Intelligence, Royalty, Sterling Pay and RSI Glasses, with dollar prices and no gas to worry about: Luxor pays it for its users.',
                'It is a standard Token-2022 token on Solana, with no custom code and no freeze authority. Every power over the token sits in a 4-of-6 Squads multisig.',
            ],
            cta: 'View the technical sheet',
        };
    return (
        <Split media={<Image src="/images/philosophy.png" alt="Luxor ecosystem" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />}>
            <span className={EYEBROW}>{c.eyebrow}</span>
            <h2 className={`${H2} mb-8`}>{c.title}</h2>
            <div className="flex flex-col gap-6 max-w-xl">
                {c.p.map((t) => <p key={t} className={BODY.replace('zinc-400', 'zinc-300')}>{t}</p>)}
            </div>
            <Link href="/luxor" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-blue-300 transition-colors">
                {c.cta} <ArrowRight size={16} />
            </Link>
        </Split>
    );
}

/* ------------------------------------------------------------------ */
/* Utility                                                             */
/* ------------------------------------------------------------------ */

export function UtilitySection() {
    const lang = useLang();
    const c = lang === 'es'
        ? {
            eyebrow: 'Utilidad', title: 'Qué puedes hacer con LXR', intro: 'LXR conecta todas las aplicaciones y servicios de Luxor con un solo activo.',
            items: [
                ['Pagar servicios', 'Paga Roosevelt Super Intelligence, Royalty y Sterling Pay con LXR, con precios en dólares.'],
                ['Olvidarte del gas', 'Dentro de las apps de Luxor, el gas de Solana lo paga Luxor. Solo necesitas LXR.'],
                ['Descuentos y prioridad', 'Precios más eficientes, prioridad y acceso anticipado a nuevas funciones.'],
                ['Cobrar en tu negocio', 'Acepta LXR y otros activos con el POS de Sterling Pay cuando esté disponible.'],
            ],
            note: 'LXR es un token de utilidad: no da derecho a ganancias, comisiones ni participación en Luxor Intelligence LLC.',
        }
        : {
            eyebrow: 'Utility', title: 'What you can do with LXR', intro: 'LXR connects every Luxor application and service with a single asset.',
            items: [
                ['Pay for services', 'Pay for Roosevelt Super Intelligence, Royalty and Sterling Pay with LXR, with prices in dollars.'],
                ['Forget about gas', 'Inside Luxor apps, Solana gas is paid by Luxor. You only need LXR.'],
                ['Discounts and priority', 'More efficient prices, priority and early access to new features.'],
                ['Get paid in your business', 'Accept LXR and other assets with the Sterling Pay POS once it is available.'],
            ],
            note: 'LXR is a utility token: it gives no right to profits, fees or ownership in Luxor Intelligence LLC.',
        };
    return (
        <Split reverse media={<Image src="/images/architecture.png" alt="Luxor architecture" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />}>
            <span className={EYEBROW}>{c.eyebrow}</span>
            <h2 className={`${H2} mb-6`}>{c.title}</h2>
            <p className={`${BODY} text-zinc-300 max-w-xl mb-10`}>{c.intro}</p>
            <div className="flex flex-col gap-7 max-w-xl">
                {c.items.map(([t, d]) => (
                    <div key={t}>
                        <h3 className="text-base md:text-lg font-semibold text-white tracking-tight">{t}</h3>
                        <p className={`${BODY} mt-1.5`}>{d}</p>
                    </div>
                ))}
            </div>
            <p className="mt-10 text-xs text-white/35 max-w-xl">{c.note}</p>
        </Split>
    );
}

/* ------------------------------------------------------------------ */
/* How to get LXR                                                      */
/* ------------------------------------------------------------------ */

export function HowToGetSection() {
    const lang = useLang();
    const [copied, setCopied] = useState(false);
    const c = lang === 'es'
        ? {
            eyebrow: 'Cómo conseguir LXR', title: 'Tres pasos, desde tu propia wallet',
            steps: [
                ['1. Crea una wallet de Solana', 'Phantom, Solflare o Royalty cuando esté disponible. Guarda tu frase semilla fuera de línea y no la compartas nunca.'],
                ['2. Consigue USDC o SOL', 'Cómpralos en un exchange y envíalos a tu wallet. El pool oficial de LXR es contra USDC.'],
                ['3. Cambia por LXR', 'Cuando abra el pool en Meteora (enero de 2027), cambia en Meteora o Jupiter. Revisa siempre la dirección del mint.'],
            ],
            mint: 'Mint oficial', copy: 'Copiar', copied: 'Copiado', airdrop: 'O recibe LXR gratis en el airdrop comunitario',
        }
        : {
            eyebrow: 'How to get LXR', title: 'Three steps, from your own wallet',
            steps: [
                ['1. Create a Solana wallet', 'Phantom, Solflare or Royalty once available. Keep your seed phrase offline and never share it.'],
                ['2. Get USDC or SOL', 'Buy them on an exchange and send them to your wallet. The official LXR pool is paired with USDC.'],
                ['3. Swap for LXR', 'When the Meteora pool opens (January 2027), swap on Meteora or Jupiter. Always check the mint address.'],
            ],
            mint: 'Official mint', copy: 'Copy', copied: 'Copied', airdrop: 'Or receive LXR for free in the community airdrop',
        };
    const copy = () => navigator.clipboard.writeText(LXR.mint).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }).catch(() => {});
    return (
        <Split media={
            <PingPongVideo
                src="https://firebasestorage.googleapis.com/v0/b/udreamms-platform-1.firebasestorage.app/o/Untitled.mp4?alt=media&token=15be5543-6d82-416f-9337-c64985e77632"
                className="absolute inset-0 w-full h-full"
                videoClassName="w-full h-full object-cover"
            />
        }>
            <span className={EYEBROW}>{c.eyebrow}</span>
            <h2 className={`${H2} mb-10`}>{c.title}</h2>
            <div className="flex flex-col gap-7 max-w-xl">
                {c.steps.map(([t, d]) => (
                    <div key={t}>
                        <h3 className="text-base md:text-lg font-semibold text-white tracking-tight">{t}</h3>
                        <p className={`${BODY} mt-1.5`}>{d}</p>
                    </div>
                ))}
            </div>
            <div className="mt-10 max-w-xl">
                <span className="text-xs uppercase tracking-[0.18em] text-white/40">{c.mint}</span>
                <button type="button" onClick={copy} className="mt-2 w-full flex items-center justify-between gap-4 text-left group">
                    <code className="font-mono text-sm text-white/85 break-all">{LXR.mint}</code>
                    <span className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-white/50 group-hover:text-white">
                        {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />} {copied ? c.copied : c.copy}
                    </span>
                </button>
                <Link href="/airdrop" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-blue-300 transition-colors">
                    {c.airdrop} <ArrowRight size={16} />
                </Link>
            </div>
        </Split>
    );
}

/* ------------------------------------------------------------------ */
/* Ecosystem: products + rotating carousel                             */
/* ------------------------------------------------------------------ */

export function EcosystemSection() {
    const lang = useLang();
    const L = (en: string, es: string) => (lang === 'es' ? es : en);
    const products = [
        { icon: Cpu, color: 'text-blue-400', name: 'Roosevelt Super Intelligence', href: 'https://www.byroosevelt.com/', external: true, status: L('Available', 'Disponible'),
          desc: L('Super intelligence for people and businesses.', 'Superinteligencia para personas y empresas.') },
        { icon: Wallet, color: 'text-emerald-400', name: 'Royalty', href: '/coming-soon', status: L('In development', 'En desarrollo'),
          desc: L('Crypto wallet and financial app. You keep your keys.', 'Wallet y app financiera cripto. Tú controlas tus claves.') },
        { icon: Store, color: 'text-yellow-400', name: 'Sterling Pay', href: '/sterling-pay', status: L('In development', 'En desarrollo'),
          desc: L('Crypto payments, POS and token launcher.', 'Pagos cripto, POS y lanzador de tokens.') },
        { icon: Glasses, color: 'text-fuchsia-400', name: L('RSI Glasses', 'Gafas RSI'), href: '/intelligent-glasses', status: L('In development', 'En desarrollo'),
          desc: L('Smart glasses connected to RSI.', 'Gafas inteligentes conectadas a RSI.') },
    ];
    return (
        <section className="py-32 md:py-40 px-4 md:px-8 bg-black border-t border-white/5">
            <motion.div {...reveal} className="w-full max-w-[1600px] mx-auto">
                <div className="text-center mb-20 max-w-3xl mx-auto">
                    <span className={EYEBROW}>{L('The ecosystem', 'El ecosistema')}</span>
                    <h2 className={`${H2} mb-6`}>{L('Where LXR is used', 'Dónde se usa LXR')}</h2>
                    <p className="text-zinc-400 text-lg leading-relaxed">
                        {L('Luxor Intelligence products that accept LXR for payment and access. Several are still in development.',
                           'Productos de Luxor Intelligence que aceptan LXR como medio de pago y de acceso. Varios siguen en desarrollo.')}
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center max-w-6xl mx-auto">
                    {products.map(({ icon: Icon, color, name, href, external, status, desc }) => {
                        const content = (
                            <>
                                <Icon className={`mx-auto mb-6 ${color}`} size={30} strokeWidth={1.5} />
                                <h3 className="text-xl font-semibold text-white">{name}</h3>
                                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-white/35">{status}</p>
                                <p className="mt-4 text-sm text-zinc-400 leading-relaxed max-w-[240px] mx-auto">{desc}</p>
                            </>
                        );
                        return external
                            ? <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="group block hover:opacity-90">{content}</a>
                            : <Link key={name} href={href} className="group block hover:opacity-90">{content}</Link>;
                    })}
                </div>
                <div className="mt-28 text-center">
                    <h3 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">{L('An ever-growing ecosystem', 'Un ecosistema en crecimiento')}</h3>
                    <p className="mt-4 text-zinc-400 max-w-2xl mx-auto">
                        {L('Projects and communities connected to Luxor across the Americas. Drag to explore.',
                           'Proyectos y comunidades conectados a Luxor en todas las Américas. Arrastra para explorar.')}
                    </p>
                    <EcosystemCarousel assets={getEcosystemAssets(L)} />
                </div>
            </motion.div>
        </section>
    );
}

const PERSPECTIVE = 1200;
const CENTER_Z_INDEX = 700;
const AUTO_ROTATION_SPEED = -0.05;
const DRAG_SENSITIVITY = 0.15;
const MOMENTUM_FRICTION = 0.95;

function EcosystemCarousel({ assets }: { assets: EcosystemAsset[] }) {
    const rotation = useMotionValue(0);
    const [mounted, setMounted] = useState(false);
    const [radius, setRadius] = useState({ x: 600, z: 300 });
    const velocityRef = useRef(0);
    const isDragging = useRef(false);

    useEffect(() => {
        setMounted(true);
        const onResize = () => setRadius({ x: Math.min(800, window.innerWidth * 0.42), z: Math.min(400, window.innerWidth * 0.3) });
        onResize();
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    useAnimationFrame(() => {
        if (isDragging.current) return;
        if (Math.abs(velocityRef.current) > 0.01) {
            rotation.set(rotation.get() + velocityRef.current);
            velocityRef.current *= MOMENTUM_FRICTION;
        } else {
            rotation.set(rotation.get() + AUTO_ROTATION_SPEED);
        }
    });

    const onPan = useCallback((_: unknown, info: PanInfo) => {
        const delta = info.delta.x * DRAG_SENSITIVITY;
        rotation.set(rotation.get() + delta);
        velocityRef.current = delta;
    }, [rotation]);

    if (!mounted) return <div className="h-[460px]" />;

    return (
        <div className="relative w-full h-[460px] flex items-center justify-center mt-8 overflow-hidden">
            <motion.div
                className="absolute inset-0 z-0 cursor-grab active:cursor-grabbing select-none"
                style={{ touchAction: 'pan-y' }}
                onPan={onPan}
                onPanStart={() => { isDragging.current = true; velocityRef.current = 0; }}
                onPanEnd={(_, info) => { isDragging.current = false; velocityRef.current = info.velocity.x * 0.01; }}
            />
            {assets.map((asset, index) => (
                <CarouselItem key={asset.title} asset={asset} index={index} total={assets.length} rotation={rotation} radius={radius} />
            ))}
        </div>
    );
}

function CarouselItem({ asset, index, total, rotation, radius }: { asset: EcosystemAsset; index: number; total: number; rotation: MotionValue<number>; radius: { x: number; z: number } }) {
    const angleOffset = (360 / total) * index;
    const x = useTransform(rotation, (r) => Math.sin(((r + angleOffset) * Math.PI) / 180) * radius.x);
    const z = useTransform(rotation, (r) => Math.cos(((r + angleOffset) * Math.PI) / 180) * radius.z);
    const scale = useTransform(z, (zv) => (zv + PERSPECTIVE) / PERSPECTIVE);
    const opacity = useTransform(z, (zv) => Math.min(1, Math.max(0.35, (zv + radius.z) / (2 * radius.z) + 0.3)));
    const y = useTransform(z, (zv) => 40 + zv * 0.2);
    const zIndex = useTransform(z, (zv) => Math.round(zv + CENTER_Z_INDEX));

    return (
        <motion.div className="absolute top-1/2 left-1/2 pointer-events-none" style={{ x, y, scale, opacity, zIndex }}>
            <div className="pointer-events-auto relative -translate-x-1/2 -translate-y-1/2 group">
                <a href={asset.href} target={asset.external ? '_blank' : undefined} rel={asset.external ? 'noopener noreferrer' : undefined}
                    className="block w-16 h-16 md:w-20 md:h-20 rounded-full p-1 border border-white/10 hover:border-blue-500 hover:scale-110 transition-all duration-500 hover:drop-shadow-[0_0_28px_rgba(59,130,246,0.5)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={asset.image} alt={asset.title} className="w-full h-full rounded-full object-cover" />
                </a>
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-black/90 px-4 py-2 rounded-lg border border-white/10 text-xs font-semibold text-white pointer-events-none">
                    {asset.title}
                </div>
            </div>
        </motion.div>
    );
}

/* ------------------------------------------------------------------ */
/* Future modules                                                      */
/* ------------------------------------------------------------------ */

export function FutureSection() {
    const lang = useLang();
    const L = (en: string, es: string) => (lang === 'es' ? es : en);
    const items = [
        { name: 'Luxor Origin', sym: 'LXRO', href: '/lux-origin', d: L('Future token of the ecosystem, separate from LXR.', 'Token futuro del ecosistema, independiente de LXR.') },
        { name: 'Excelsior', sym: 'XLS', href: '/excelsior', d: L('Locked module. Receives 30% of LXR fees today.', 'Módulo bloqueado. Hoy recibe el 30% de las comisiones de LXR.') },
        { name: 'Stablecoin', sym: 'USDX', href: '/stablecoin', d: L('Planned stablecoin. Its reserve receives 30% of fees.', 'Stablecoin prevista. Su reserva recibe el 30% de las comisiones.') },
    ];
    return (
        <section className="py-32 md:py-40 px-6 bg-black border-t border-white/5">
            <motion.div {...reveal} className="max-w-6xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className={EYEBROW}>{L('What comes next', 'Lo que viene')}</span>
                    <h2 className={`${H2} mb-6`}>{L('Future modules', 'Módulos futuros')}</h2>
                    <p className="text-zinc-400 text-lg leading-relaxed">
                        {L('None of these tokens exists yet. They will launch only with a final design, legal review and an audit. Any token using these names today is fake.',
                           'Ninguno de estos tokens existe todavía. Se lanzarán solo con diseño final, revisión legal y auditoría. Cualquier token con estos nombres hoy es falso.')}
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-14 text-center">
                    {items.map((m) => (
                        <Link key={m.sym} href={m.href} className="group block">
                            <div className="text-5xl md:text-6xl font-semibold tracking-tight bg-gradient-to-b from-white to-white/30 bg-clip-text text-transparent">${m.sym}</div>
                            <h3 className="mt-5 text-xl font-semibold text-white">{m.name}</h3>
                            <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-amber-300/80">{L('In design', 'En diseño')}</p>
                            <p className="mt-4 text-sm text-zinc-400 leading-relaxed max-w-xs mx-auto">{m.d}</p>
                        </Link>
                    ))}
                </div>
                <div className="mt-16 text-center">
                    <Link href="/roadmap" className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white">
                        {L('View the roadmap', 'Ver la hoja de ruta')} <ArrowRight size={15} />
                    </Link>
                </div>
            </motion.div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export function FaqSection() {
    const lang = useLang();
    const es = lang === 'es';
    const items: [string, string][] = es
        ? [
            ['¿LXR es una inversión?', 'No. LXR es un token de utilidad para usar los productos de Luxor. No da derecho a ganancias, dividendos ni comisiones, y su precio puede subir, bajar o llegar a cero.'],
            ['¿Cuándo se puede comprar?', 'El pool oficial LXR/USDC en Meteora está previsto para el lanzamiento de enero de 2027. Antes de esa fecha no existe un pool oficial: cualquier otro es falso.'],
            ['¿Qué es la comisión del 1%?', 'Cada transferencia de LXR paga un 1% que cobra el vault #7 del multisig. Se reparte 30% a la reserva de USDX, 30% al vault Excelsior y 40% al fundador. El tope público es 2%.'],
            ['¿Pueden congelar o quitarme mis LXR?', 'No. El token no tiene autoridad de congelamiento ni código propio. Nadie puede congelar ni mover tokens de tu wallet.'],
            ['¿Quién controla el token?', `Un multisig de Squads con ${SQUADS.threshold} de ${SQUADS.members} firmas controla la emisión, la metadata y la comisión. Todo es verificable on-chain.`],
            ['¿Hubo una venta privada?', 'Sí. La gestionó directamente la empresa del 15 de mayo al 31 de octubre de 2026 y ya está cerrada. No hay preventa abierta.'],
        ]
        : [
            ['Is LXR an investment?', 'No. LXR is a utility token for using Luxor products. It gives no right to profits, dividends or fees, and its price can go up, down or to zero.'],
            ['When can I buy it?', 'The official LXR/USDC pool on Meteora is planned for the January 2027 launch. Before that date there is no official pool: any other one is fake.'],
            ['What is the 1% fee?', 'Every LXR transfer pays 1%, collected by multisig vault #7. It is split 30% to the USDX reserve, 30% to the Excelsior vault and 40% to the founder. The public cap is 2%.'],
            ['Can my LXR be frozen or taken?', 'No. The token has no freeze authority and no custom code. Nobody can freeze or move tokens from your wallet.'],
            ['Who controls the token?', `A Squads multisig with ${SQUADS.threshold} of ${SQUADS.members} signatures controls emission, metadata and the fee. Everything is verifiable on-chain.`],
            ['Was there a private sale?', 'Yes. It was run directly by the company from May 15 to October 31, 2026 and is closed. There is no open presale.'],
        ];
    return (
        <section className="py-32 md:py-40 px-6 bg-black border-t border-white/5">
            <div className="max-w-3xl mx-auto">
                <motion.div {...reveal} className="text-center mb-16">
                    <span className={EYEBROW}>{es ? 'Preguntas frecuentes' : 'FAQ'}</span>
                    <h2 className={H2}>{es ? 'Lo esencial antes de empezar' : 'The essentials before you start'}</h2>
                </motion.div>
                <div>
                    {items.map(([q, a]) => (
                        <details key={q} className="group py-6 border-b border-white/5">
                            <summary className="flex items-center justify-between gap-6 cursor-pointer list-none text-white font-semibold text-base md:text-lg">
                                {q}
                                <Plus size={18} className="shrink-0 text-white/40 transition-transform group-open:rotate-45" />
                            </summary>
                            <p className="mt-3 text-zinc-400 leading-relaxed pr-10">{a}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* Final call to action                                                */
/* ------------------------------------------------------------------ */

export function FinalCta() {
    const lang = useLang();
    const es = lang === 'es';
    return (
        <section className="py-32 md:py-48 px-4 md:px-8 relative overflow-hidden bg-black border-t border-white/5">
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, type: 'spring', bounce: 0.3 }}
                className="w-full max-w-4xl mx-auto text-center"
            >
                <h2 className="text-4xl lg:text-6xl font-semibold text-white mb-10 tracking-tight">
                    {es ? 'LXR se lanza en enero de 2027' : 'LXR launches in January 2027'}
                </h2>
                <p className="text-zinc-300 text-lg md:text-xl leading-relaxed mb-14 max-w-3xl mx-auto">
                    {es
                        ? 'Sigue el lanzamiento en los canales oficiales, revisa la dirección del token y comprueba los datos on-chain en vivo.'
                        : 'Follow the launch on the official channels, check the token address and verify the live on-chain data.'}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="/community" className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-zinc-200 transition-colors w-full sm:w-auto">
                        {es ? 'Únete a la comunidad' : 'Join the community'}
                    </Link>
                    <Link href="/luxor" className="px-8 py-4 border border-white/30 text-white font-semibold rounded-full hover:bg-white/5 transition-colors w-full sm:w-auto inline-flex items-center justify-center gap-2">
                        {es ? 'Ver el token LXR' : 'View the LXR token'} <ArrowUpRight size={16} />
                    </Link>
                </div>
                <div className="mt-28 md:mt-36 flex justify-center">
                    <div className="relative w-72 h-72 md:w-96 md:h-96">
                        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.25)_0%,transparent_65%)] blur-2xl" />
                        <Image src="/assets/icons/luxor-sphere.webp" alt="Luxor Standard" fill sizes="384px" className="object-contain" />
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
