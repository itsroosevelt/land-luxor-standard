'use client';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Link } from '@/i18n/routing';
import { ConnectAppButton } from './ConnectAppButton';

export function CTASection() {
    const t = useTranslations('HomePage');
    return (
        <section className="py-32 md:py-48 px-4 md:px-8 relative overflow-hidden bg-black">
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

                <div className="mt-32 md:mt-48 flex justify-center">
                    <div className="w-64 h-64 md:w-80 md:h-80 relative rounded-full overflow-hidden shadow-[0_0_60px_rgba(59,130,246,0.15)] group">
                        <img
                            src="/images/token-lxr.webp"
                            alt="Luxor Token"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                </div>

                <div className="mt-24 md:mt-32 flex justify-center">
                    <ConnectAppButton inline />
                </div>
            </motion.div>
        </section>
    );
}
