'use client';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Link } from '@/i18n/routing';
import { ConnectAppButton } from './ConnectAppButton';
import { LXR } from '@/lib/token/lxr';

export function CTASection() {
    const t = useTranslations('HomePage');
    return (
        <section className="py-16 md:py-24 lg:py-48 px-4 md:px-8 relative overflow-hidden bg-black">
            <motion.div 
                initial={{ opacity: 0, scale: 0.85, y: 40 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                className="w-full max-w-[1800px] mx-auto text-center relative z-10"
            >

                <h2 className="text-4xl lg:text-6xl font-medium font-sans text-white mb-12 md:mb-16 tracking-tight relative z-20">
                    {t('cta.title')}
                </h2>
                <p className="text-zinc-300 text-base md:text-lg leading-relaxed mb-16 md:mb-24 max-w-3xl mx-auto relative z-20">
                    {t('cta.desc')}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="/luxor" className="h-9 text-sm px-8 inline-flex items-center justify-center rounded-xl bg-white text-black font-semibold hover:bg-zinc-200 transition-colors w-full sm:w-auto">
                        Tokenomics
                    </Link>
                    <Link href="/transparency" className="h-9 text-sm px-8 inline-flex items-center justify-center rounded-xl border border-white/30 text-white font-semibold hover:bg-white/5 transition-colors w-full sm:w-auto">
                        {t('cta.btn_buy')}
                    </Link>
                </div>

                <div className="mt-16 md:mt-24 lg:mt-48 flex justify-center">
                    <div className="w-[min(92vw,24rem)] aspect-square shrink-0 relative rounded-full overflow-hidden shadow-[0_0_60px_rgba(212,175,55,0.25)]">
                        <img
                            src="/images/token-lxr.webp"
                            alt="Luxor Token"
                            className="w-full h-full object-cover"
                        />
                        {/* Gold rim over the image's grey one, with the contract address engraved inside it */}
                        <svg viewBox="0 0 1000 1000" className="absolute inset-0 w-full h-full" role="img" aria-label={`The utility token of the Luxor Intelligence ecosystem. LXR ${LXR.mint} 2025`}>
                            <defs>
                                <linearGradient id="lxr-gold" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="0" stopColor="#f9e7a1" />
                                    <stop offset="0.3" stopColor="#d4af37" />
                                    <stop offset="0.55" stopColor="#8a6d1d" />
                                    <stop offset="0.75" stopColor="#f3d77a" />
                                    <stop offset="1" stopColor="#b8912a" />
                                </linearGradient>
                                <path id="lxr-rim" d="M500,946 a446,446 0 1,1 0.01,0" />
                            </defs>
                            <circle cx="500" cy="500" r="486" fill="none" stroke="#060606" strokeWidth="28" />
                            <circle cx="500" cy="500" r="495" fill="none" stroke="url(#lxr-gold)" strokeWidth="9" />
                            {/* Phrase and address in one line around the top; the year sits in the gap at the bottom */}
                            <g className="font-sans" fill="#ffffff" fontSize="28" fontWeight="400" textAnchor="middle">
                                <text letterSpacing="3">
                                    <textPath href="#lxr-rim" startOffset="50%">{`THE UTILITY TOKEN OF THE LUXOR INTELLIGENCE ECOSYSTEM  \u2022  ${LXR.mint}`}</textPath>
                                </text>
                                <text x="500" y="956">2025</text>
                            </g>
                        </svg>
                    </div>
                </div>

                <div className="mt-12 lg:mt-32 flex justify-center">
                    <ConnectAppButton inline />
                </div>
            </motion.div>
        </section>
    );
}
