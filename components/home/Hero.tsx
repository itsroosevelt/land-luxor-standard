'use client';

import { motion, useInView } from 'framer-motion';
import { ArrowRight, Copy, CheckCircle2, ExternalLink } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { useLocale } from 'next-intl';
import React, { useRef, useEffect, useState, Fragment } from 'react';

interface HeroProps {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaText: string;
    ctaLink: string;
}

export const Hero = ({ eyebrow, title, subtitle, ctaText, ctaLink }: HeroProps) => {
    const locale = useLocale();
    const badgeText = locale === 'es' ? 'Lanzamiento oficial' : 'Official launch';
    const launchLabel = locale === 'es' ? 'Lanzamiento del token' : 'Token Launch';
    const launchDateText = locale === 'es' ? '1 de enero de 2027, 11:59 PM (MST)' : 'January 1, 2027, 11:59 PM (MST)';
    const communityText = locale === 'es' ? 'Únete a la comunidad' : 'Join the community';
    const units = locale === 'es' ? ['Días', 'Horas', 'Min', 'Seg'] : ['Days', 'Hours', 'Min', 'Sec'];
    const copyTitle = locale === 'es' ? 'Copiar dirección' : 'Copy address';

    const bgVideoUrl = "https://firebasestorage.googleapis.com/v0/b/udreamms-platform-1.firebasestorage.app/o/New%20Video%20Luxor.mp4?alt=media&token=a5cd5a16-be9f-43df-bd1e-e702012fa88d";

    const contractAddress = 'LXRSE83i1qPHw84vxhnsdF99Mkrgm4hEUi5up4GGGdM';
    const [copied, setCopied] = useState(false);

    const handleCopyContract = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard.writeText(contractAddress);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [isMounted, setIsMounted] = useState(false);

    const sectionRef = useRef<HTMLElement>(null);
    const bgVideoRef = useRef<HTMLVideoElement>(null);
    const isSectionInView = useInView(sectionRef, { amount: 0.1 });

    useEffect(() => {
        if (bgVideoRef.current) {
            if (isSectionInView) bgVideoRef.current.play().catch(() => { });
            else bgVideoRef.current.pause();
        }
    }, [isSectionInView]);

    useEffect(() => {
        setIsMounted(true);
        const targetDate = new Date('2027-01-01T23:59:00-07:00').getTime();
        const updateCountdown = () => {
            const now = new Date().getTime();
            const difference = targetDate - now;
            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds: Math.floor((difference % (1000 * 60)) / 1000),
                });
            } else {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            }
        };
        updateCountdown();
        const interval = setInterval(updateCountdown, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section ref={sectionRef} className="relative w-full h-[100svh] flex flex-col justify-end overflow-hidden bg-black">

            {/* Background Video */}
            <div className="absolute inset-0 z-0 flex items-center justify-center">
                <video
                    ref={bgVideoRef}
                    autoPlay muted loop playsInline preload="metadata"
                    className="w-full h-full object-cover object-center brightness-50 scale-[1.2] -translate-y-8 md:-translate-y-12 lg:-translate-y-16"
                    src={bgVideoUrl}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/20" />
            </div>

            {/* Content */}
            <div className="relative z-10 w-full px-8 pb-16 pt-32 md:pb-24 md:px-20 lg:px-20 flex flex-col lg:flex-row items-end justify-between gap-16 lg:gap-8 lg:pb-32">

                {/* LEFT: Identity Block */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="flex flex-col items-start text-left max-w-2xl lg:-mb-10"
                >
                    {eyebrow && (
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-400 mb-5 font-sans">
                            {eyebrow}
                        </span>
                    )}

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-6 tracking-tight leading-[1.05] font-sans whitespace-pre-line">
                        {title.split('Luxor').map((part, i, arr) => (
                            <Fragment key={i}>
                                {part}
                                {i !== arr.length - 1 && (
                                    <span className="bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent">Luxor</span>
                                )}
                            </Fragment>
                        ))}
                    </h1>

                    <p className="text-sm md:text-base lg:text-lg text-white/65 max-w-xl leading-relaxed font-sans">
                        {subtitle}
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                        <Link href={ctaLink} className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-full bg-white text-black text-sm font-semibold hover:bg-zinc-200 transition-colors">
                            {ctaText} <ArrowRight size={16} />
                        </Link>
                        <Link href="/community" className="inline-flex items-center justify-center px-7 h-12 rounded-full border border-white/25 text-white text-sm font-semibold hover:border-white/60 transition-colors">
                            {communityText}
                        </Link>
                    </div>

                </motion.div>

                {/* RIGHT: Presale Card */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
                    className="w-full max-w-sm lg:max-w-md mt-10 lg:mt-0 flex flex-col items-center justify-center text-white p-2"
                >
                    <div className="group flex flex-col items-center justify-center text-white">


                            <Link
                                href="/luxor"
                                className="mb-5 flex items-center justify-center gap-2 sm:gap-3 whitespace-nowrap opacity-90 transition-opacity hover:opacity-100"
                            >
                                <span className="inline-flex items-center gap-1.5 text-[9px] md:text-[10px] uppercase tracking-wider font-semibold text-blue-400">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)] animate-pulse" />
                                    {badgeText}
                                </span>
                                <span className="text-[9px] md:text-[10px] uppercase tracking-wider font-semibold text-white/80">
                                    $LXR
                                </span>
                            </Link>

                            {isMounted ? (
                                <div className="flex items-center gap-1.5 sm:gap-3 lg:gap-4 group-hover:drop-shadow-[0_0_20px_rgba(96,165,250,0.4)] transition-all">
                                    <div className="flex flex-col items-center min-w-[40px] md:min-w-[50px] lg:min-w-[60px]">
                                        <span suppressHydrationWarning className="text-4xl md:text-5xl lg:text-7xl font-medium font-sans tracking-tighter drop-shadow-lg tabular-nums">{timeLeft.days}</span>
                                        <span className="text-[8px] md:text-[10px] lg:text-xs uppercase tracking-widest text-white/50 mt-1 font-semibold">{units[0]}</span>
                                    </div>
                                    <div className="text-2xl md:text-3xl lg:text-5xl mb-4 md:mb-6 font-light text-white/30 animate-pulse">:</div>
                                    <div className="flex flex-col items-center min-w-[40px] md:min-w-[50px] lg:min-w-[60px]">
                                        <span suppressHydrationWarning className="text-4xl md:text-5xl lg:text-7xl font-medium font-sans tracking-tighter drop-shadow-lg tabular-nums">{String(timeLeft.hours).padStart(2, '0')}</span>
                                        <span className="text-[8px] md:text-[10px] lg:text-xs uppercase tracking-widest text-white/50 mt-1 font-semibold">{units[1]}</span>
                                    </div>
                                    <div className="text-2xl md:text-3xl lg:text-5xl mb-4 md:mb-6 font-light text-white/30 animate-pulse">:</div>
                                    <div className="flex flex-col items-center min-w-[40px] md:min-w-[50px] lg:min-w-[60px]">
                                        <span suppressHydrationWarning className="text-4xl md:text-5xl lg:text-7xl font-medium font-sans tracking-tighter drop-shadow-lg tabular-nums">{String(timeLeft.minutes).padStart(2, '0')}</span>
                                        <span className="text-[8px] md:text-[10px] lg:text-xs uppercase tracking-widest text-white/50 mt-1 font-semibold">{units[2]}</span>
                                    </div>
                                    <div className="text-2xl md:text-3xl lg:text-5xl mb-4 md:mb-6 font-light text-white/30 animate-pulse">:</div>
                                    <div className="flex flex-col items-center min-w-[40px] md:min-w-[50px] lg:min-w-[60px]">
                                        <span suppressHydrationWarning className="text-4xl md:text-5xl lg:text-7xl font-medium font-sans tracking-tighter drop-shadow-lg tabular-nums">{String(timeLeft.seconds).padStart(2, '0')}</span>
                                        <span className="text-[8px] md:text-[10px] lg:text-xs uppercase tracking-widest text-white/50 mt-1 font-semibold">{units[3]}</span>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex items-center gap-1.5 sm:gap-3 lg:gap-4 opacity-0">
                                    {/* Placeholder */}
                                    <div className="flex flex-col items-center min-w-[40px] md:min-w-[50px] lg:min-w-[60px]">
                                        <span className="text-4xl md:text-5xl lg:text-7xl font-semibold font-sans tracking-tighter">0</span>
                                    </div>
                                </div>
                            )}

                            <div className="mt-4 flex items-center justify-center gap-2">
                                <span className="text-[9px] md:text-[10px] uppercase tracking-wider font-semibold text-white/80">CA</span>
                                <span className="text-white/90 font-mono text-[9px] md:text-[10px] tracking-tight break-all">
                                    {contractAddress}
                                </span>
                                <div className="flex flex-shrink-0 items-center gap-1.5 pl-1.5 border-l border-white/15">
                                    <button
                                        onClick={handleCopyContract}
                                        type="button"
                                        title={copyTitle}
                                        className="p-0.5 text-white/50 hover:text-white transition-colors cursor-pointer"
                                    >
                                        {copied ? (
                                            <CheckCircle2 size={14} className="text-green-400" />
                                        ) : (
                                            <Copy size={14} />
                                        )}
                                    </button>
                                    <a
                                        href={`https://solscan.io/token/${contractAddress}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        title="Solscan"
                                        className="p-0.5 text-white/50 hover:text-blue-400 transition-colors cursor-pointer"
                                    >
                                        <ExternalLink size={14} />
                                    </a>
                                </div>
                            </div>

                            <div className="mt-4 flex flex-wrap items-baseline justify-center gap-x-2 sm:gap-x-3 text-center">
                                <span className="text-[9px] md:text-[10px] uppercase tracking-wider font-semibold text-white/80">
                                    {launchLabel}
                                </span>
                                <span className="text-[9px] md:text-[10px] uppercase tracking-wider font-medium text-white/50 whitespace-nowrap">
                                    {launchDateText}
                                </span>
                            </div>

                    </div>
                </motion.div>

            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden lg:flex flex-col items-center"
            >
                <div className="w-[1px] h-10 bg-gradient-to-b from-transparent via-white/30 to-transparent animate-pulse" />
            </motion.div>

        </section>
    );
};
