'use client';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

type ShapeType = 'heart' | 'brackets' | 'globe' | null;
type Point = { x: number; y: number };
type Focus = { x: number; y: number; size: number } | null;

const PARTICLE_COUNT = 4500;

/* ------------------------------------------------------------------ */
/* Shapes, drawn as clean outlines in a unit box (-1..1)               */
/* ------------------------------------------------------------------ */

function quad(a: Point, c: Point, b: Point, steps = 40): Point[] {
    const out: Point[] = [];
    for (let i = 0; i <= steps; i++) {
        const t = i / steps, u = 1 - t;
        out.push({ x: u * u * a.x + 2 * u * t * c.x + t * t * b.x, y: u * u * a.y + 2 * u * t * c.y + t * t * b.y });
    }
    return out;
}

function line(a: Point, b: Point, steps = 40): Point[] {
    return Array.from({ length: steps + 1 }, (_, i) => ({ x: a.x + (b.x - a.x) * (i / steps), y: a.y + (b.y - a.y) * (i / steps) }));
}

function ellipse(rx: number, ry: number, steps = 160): Point[] {
    return Array.from({ length: steps + 1 }, (_, i) => {
        const t = (i / steps) * Math.PI * 2;
        return { x: Math.cos(t) * rx, y: Math.sin(t) * ry };
    });
}

/** Opening curly brace "{", tip pointing left, centred on x = 0. */
function brace(): Point[] {
    const w = 0.22, tip = -0.2;
    return [
        ...quad({ x: w, y: -1 }, { x: 0, y: -1 }, { x: 0, y: -0.78 }),
        ...line({ x: 0, y: -0.78 }, { x: 0, y: -0.2 }),
        ...quad({ x: 0, y: -0.2 }, { x: 0, y: 0 }, { x: tip, y: 0 }),
        ...quad({ x: tip, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0.2 }),
        ...line({ x: 0, y: 0.2 }, { x: 0, y: 0.78 }),
        ...quad({ x: 0, y: 0.78 }, { x: 0, y: 1 }, { x: w, y: 1 }),
    ];
}

function shapePaths(type: Exclude<ShapeType, null>): Point[][] {
    if (type === 'heart') {
        const pts = Array.from({ length: 400 }, (_, i) => {
            const t = (i / 399) * Math.PI * 2;
            const x = 16 * Math.sin(t) ** 3;
            const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            return { x: x / 17, y: (y + 2.5) / 17 };
        });
        return [pts];
    }
    if (type === 'brackets') {
        const left = brace().map((p) => ({ x: p.x - 0.62, y: p.y * 0.95 }));
        const right = brace().map((p) => ({ x: -p.x + 0.62, y: p.y * 0.95 }));
        const slash = line({ x: 0.16, y: -0.62 }, { x: -0.16, y: 0.62 });
        return [left, slash, right];
    }
    // Globe: outline, meridians and parallels
    const paths: Point[][] = [ellipse(1, 1), ellipse(0.38, 1), ellipse(0.75, 1), line({ x: 0, y: -1 }, { x: 0, y: 1 })];
    for (const y of [-0.5, 0, 0.5]) {
        const half = Math.sqrt(1 - y * y);
        paths.push(line({ x: -half, y }, { x: half, y }));
    }
    return paths;
}

/** Spreads `count` targets evenly along the outline (by length), with a thin stroke. */
function sampleShape(type: Exclude<ShapeType, null>, focus: NonNullable<Focus>, count: number): Point[] {
    const scale = focus.size;
    const segs: { a: Point; b: Point; len: number }[] = [];
    let total = 0;
    for (const path of shapePaths(type)) {
        for (let i = 1; i < path.length; i++) {
            const a = path[i - 1], b = path[i];
            const len = Math.hypot(b.x - a.x, b.y - a.y);
            if (len > 0) { segs.push({ a, b, len }); total += len; }
        }
    }
    const out: Point[] = [];
    const stroke = Math.max(2.5, scale * 0.025);
    let s = 0, acc = 0;
    for (let i = 0; i < count; i++) {
        const d = ((i + 0.5) / count) * total;
        while (s < segs.length - 1 && acc + segs[s].len < d) { acc += segs[s].len; s++; }
        const { a, b, len } = segs[s];
        const t = Math.min(1, Math.max(0, (d - acc) / len));
        // small Gaussian-like offset gives the line some body without blurring it
        const r = (Math.random() + Math.random() + Math.random() - 1.5) * stroke;
        const ang = Math.random() * Math.PI * 2;
        out.push({
            x: focus.x + (a.x + (b.x - a.x) * t) * scale + Math.cos(ang) * r,
            y: focus.y + (a.y + (b.y - a.y) * t) * scale + Math.sin(ang) * r,
        });
    }
    // shuffle so particles travel from every direction instead of in a sweep
    for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
}

/* ------------------------------------------------------------------ */
/* Particle field                                                      */
/* ------------------------------------------------------------------ */

function GlobalParticles({ activeShape, focus, isVisible }: { activeShape: ShapeType; focus: Focus; isVisible: boolean }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const targetsRef = useRef<Point[] | null>(null);

    // New shape or position: compute the targets once, not every frame
    useEffect(() => {
        targetsRef.current = activeShape && focus ? sampleShape(activeShape, focus, PARTICLE_COUNT) : null;
    }, [activeShape, focus]);

    useEffect(() => {
        if (!isVisible) return;
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;

        let frame = 0;
        let w = 0, h = 0;
        const n = PARTICLE_COUNT;
        const x = new Float32Array(n), y = new Float32Array(n);
        const bx = new Float32Array(n), by = new Float32Array(n);
        const vx = new Float32Array(n), vy = new Float32Array(n);
        const size = new Float32Array(n), alpha = new Float32Array(n), glow = new Float32Array(n), speed = new Float32Array(n);

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = canvas.offsetWidth; h = canvas.offsetHeight;
            canvas.width = w * dpr; canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();
        for (let i = 0; i < n; i++) {
            x[i] = bx[i] = Math.random() * w;
            y[i] = by[i] = Math.random() * h;
            vx[i] = (Math.random() - 0.5) * 0.3;
            vy[i] = (Math.random() - 0.5) * 0.3;
            size[i] = Math.random() * 0.9 + 0.35;
            alpha[i] = Math.random() * 0.15 + 0.05;
            glow[i] = Math.random() * 0.45 + 0.45; // brightness once in a shape
            speed[i] = 0.06 + Math.random() * 0.05; // slight stagger when gathering
        }

        const render = () => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = '#ffffff';
            const targets = targetsRef.current;
            for (let i = 0; i < n; i++) {
                bx[i] += vx[i]; by[i] += vy[i];
                if (bx[i] < 0 || bx[i] > w) vx[i] *= -1;
                if (by[i] < 0 || by[i] > h) vy[i] *= -1;
                let a: number;
                if (targets) {
                    const t = targets[i];
                    x[i] += (t.x - x[i]) * speed[i];
                    y[i] += (t.y - y[i]) * speed[i];
                    a = glow[i];
                } else {
                    x[i] += (bx[i] - x[i]) * 0.02;
                    y[i] += (by[i] - y[i]) * 0.02;
                    a = alpha[i];
                }
                ctx.globalAlpha = a;
                ctx.beginPath();
                ctx.arc(x[i], y[i], size[i], 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
            frame = requestAnimationFrame(render);
        };

        window.addEventListener('resize', resize);
        render();
        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(frame);
        };
    }, [isVisible]);

    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />;
}

export function BracketsSection() {
    const t = useTranslations('HomePage');
    const [hoveredSide, setHoveredSide] = useState<string | null>(null);
    const [centerPos, setCenterPos] = useState<Focus>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const isVisible = useInView(sectionRef, { amount: 0.1 });

    const categories = [
        { key: 'customers', shape: 'heart' as ShapeType, href: '/community', style: 'bg-zinc-800 text-white' },
        { key: 'builders', shape: 'brackets' as ShapeType, href: '/careers', style: 'bg-white text-black' },
        { key: 'merchants', shape: 'globe' as ShapeType, href: '/sterling-pay', style: 'bg-white/10 text-white border border-white/10' }
    ];

    // Buscamos la forma activa dependiendo del hover
    const activeShape = hoveredSide ? categories.find(c => c.key === hoveredSide)?.shape || null : null;

    const handleMouseEnter = (e: React.MouseEvent<HTMLElement>, key: string) => {
        setHoveredSide(key);
        if (sectionRef.current) {
            const sectionRect = sectionRef.current.getBoundingClientRect();
            const childRect = e.currentTarget.getBoundingClientRect();
            setCenterPos({
                x: childRect.left - sectionRect.left + (childRect.width / 2),
                y: childRect.top - sectionRect.top + (childRect.height / 2),
                // shape radius: fits the column, never huge
                size: Math.min(childRect.width * 0.48, 210),
            });
        }
    };

    return (
        <section
            ref={sectionRef}
            className="py-32 md:py-48 px-6 md:px-16 bg-black relative overflow-hidden min-h-[600px] flex items-center"
            onMouseLeave={() => {
                setHoveredSide(null);
                setCenterPos(null);
            }}
        >

            {/* Canvas global de fondo para TODA la sección */}
            <GlobalParticles activeShape={activeShape} focus={centerPos} isVisible={isVisible} />

            <motion.div 
                initial={{ opacity: 0, scale: 0.85, y: 40 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-24 relative z-10 w-full"
            >
                {categories.map((cat) => (
                    <div
                        key={cat.key}
                        onMouseEnter={(e) => handleMouseEnter(e, cat.key)}
                        className="group flex flex-col items-center justify-center text-center py-12 px-6 transition-all duration-500 cursor-pointer"
                    >
                        <div className={`space-y-6 transition-opacity duration-500 ${hoveredSide && hoveredSide !== cat.key ? 'opacity-30' : 'opacity-100'}`}>
                            <span className="text-[9px] uppercase tracking-widest text-zinc-500 font-medium font-sans block">
                                {t(`brackets.${cat.key}.badge`)}
                            </span>
                            <h3 className="text-2xl md:text-3xl font-normal text-white tracking-tight">
                                {t(`brackets.${cat.key}.title`)}
                            </h3>
                            <p className="text-zinc-500 text-xs md:text-sm max-w-[240px] mx-auto leading-relaxed font-sans mt-4">
                                {t(`brackets.${cat.key}.subtitle`)}
                            </p>
                            <div className="pt-4">
                                <Link
                                    href={cat.href}
                                    className={`inline-block ${cat.style} px-7 py-2.5 rounded-full text-[11px] font-medium transition-all duration-300 hover:scale-105 active:scale-95 font-sans pointer-events-auto`}>
                                    {t(`brackets.${cat.key}.btn`)}
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </motion.div>
        </section>
    );
}
