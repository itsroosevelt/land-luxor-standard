'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { motion, PanInfo, useAnimationFrame, useMotionValue, useTransform, MotionValue } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { getEcosystemAssets, type EcosystemAsset } from '@/lib/ecosystem';

type Lang = 'en' | 'es';
const useLang = (): Lang => (useLocale() === 'es' ? 'es' : 'en');

const reveal = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-100px' },
    transition: { duration: 0.8, ease: 'easeOut' },
} as const;

const EYEBROW = 'text-xs font-semibold uppercase tracking-[0.2em] text-white/40 mb-4 block';
const H2 = 'text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.1] text-white';

/* ------------------------------------------------------------------ */
/* Ecosystem: rotating carousel                                        */
/* ------------------------------------------------------------------ */

export function EcosystemSection() {
    const lang = useLang();
    const L = (en: string, es: string) => (lang === 'es' ? es : en);
    return (
        <section className="py-16 md:py-24 lg:py-40 bg-black">
            <motion.div {...reveal} className="w-full text-center">
                <h2 className="text-4xl md:text-6xl font-medium text-white tracking-tight leading-[1.1] px-6">{L('One ecosystem, built to grow', 'Un ecosistema creado para crecer')}</h2>
                <p className="mt-6 text-lg md:text-xl leading-relaxed text-white max-w-2xl mx-auto px-6">
                    {L('Discover the projects and communities connecting with Luxor across the Americas. Drag to explore.',
                       'Descubre los proyectos y comunidades que se conectan con Luxor en todas las Américas. Arrastra para explorar.')}
                </p>
                <EcosystemCarousel assets={getEcosystemAssets(L)} />
            </motion.div>
        </section>
    );
}

const PERSPECTIVE = 1200;
const CENTER_Z_INDEX = 700;
const AUTO_ROTATION_SPEED = -0.05;
const DRAG_SENSITIVITY = 0.15;
const MOMENTUM_FRICTION = 0.95;
// The orbit reaches to at most 3 cm (3 CSS cm = 113 px) from each side of the screen.
const EDGE_GAP_PX = 113;

function orbitRadius() {
    const width = document.documentElement.clientWidth;
    const itemHalf = width >= 768 ? 40 : 28; // w-20 / w-14 logos
    const gap = Math.min(EDGE_GAP_PX, width * 0.06); // narrower on phones so the orbit still opens up
    return { x: Math.max(0, width / 2 - gap - itemHalf), z: Math.min(400, width * 0.3) };
}

function EcosystemCarousel({ assets }: { assets: EcosystemAsset[] }) {
    const rotation = useMotionValue(0);
    const [mounted, setMounted] = useState(false);
    const [radius, setRadius] = useState({ x: 600, z: 300 });
    const velocityRef = useRef(0);
    const isDragging = useRef(false);

    useEffect(() => {
        setMounted(true);
        const onResize = () => setRadius(orbitRadius());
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
    const y = useTransform(z, (zv) => 40 + zv * 0.2);
    const zIndex = useTransform(z, (zv) => Math.round(zv + CENTER_Z_INDEX));

    return (
        <motion.div className="absolute top-1/2 left-1/2 pointer-events-none" style={{ x, y, scale, zIndex }}>
            <div className="pointer-events-auto relative -translate-x-1/2 -translate-y-1/2 group">
                <a href={asset.href} target={asset.external ? '_blank' : undefined} rel={asset.external ? 'noopener noreferrer' : undefined}
                    className="flex w-14 h-14 md:w-20 md:h-20 items-center justify-center overflow-hidden rounded-full border border-white/[0.07] bg-transparent">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={asset.image} alt={asset.title} className={asset.round ? 'w-full h-full object-contain' : asset.small ? 'w-[62%] h-[62%] object-contain' : 'w-[76%] h-[76%] object-contain'} />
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
        <section className="py-16 md:py-24 lg:py-40 px-6 bg-black">
            <motion.div {...reveal} className="max-w-6xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className={EYEBROW}>{L('What comes next', 'Lo que viene')}</span>
                    <h2 className="text-5xl md:text-7xl font-medium text-white tracking-tight leading-[1.1] mb-6">{L('Future modules', 'Módulos futuros')}</h2>
                    <p className="text-zinc-400 text-base leading-relaxed">
                        {L('None of these tokens exists yet. They will launch only with a final design, legal review and an audit. Any token using these names today is fake.',
                           'Ninguno de estos tokens existe todavía. Se lanzarán solo con diseño final, revisión legal y auditoría. Cualquier token con estos nombres hoy es falso.')}
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-14 text-center">
                    {items.map((m) => (
                        <Link key={m.sym} href={m.href} className="group block">
                            <div className="text-5xl md:text-6xl font-semibold tracking-tight bg-gradient-to-b from-white to-white/30 bg-clip-text text-transparent">${m.sym}</div>
                            <h3 className="mt-5 text-xl font-semibold text-white">{m.name}</h3>
                            <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-blue-400">{L('In design', 'En diseño')}</p>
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
