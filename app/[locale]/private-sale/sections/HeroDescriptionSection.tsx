'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { SaleClosedBadge } from '@/components/legal/SaleClosedBadge';

export function HeroDescriptionSection() {
    const t = useTranslations('PrivateSale');

    return (
        <section className="bg-black py-24 px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-normal tracking-tight mb-8 leading-tight text-white">
                        {t('hero.title')} <br />
                        <span className="bg-gradient-to-r from-[#60A5FA] to-[#2563EB] bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(37,99,235,0.4)] font-medium">$LXR</span>
                    </h1>
                    <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
                        {t('description.text')}
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <SaleClosedBadge />
                        <a href="#detalles" className="w-full sm:w-auto px-16 py-2 bg-black hover:bg-white/5 border border-white/20 text-white rounded-full font-normal transition-all flex items-center justify-center text-sm">
                            {t('description.cta_whitepaper')}
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
