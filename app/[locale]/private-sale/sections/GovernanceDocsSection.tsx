'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { SaleClosedBadge } from '@/components/legal/SaleClosedBadge';
import { Link } from '@/i18n/routing';

export function GovernanceDocsSection() {
    const t = useTranslations('PrivateSale');

    return (
        <section className="py-24 md:py-32 px-6 bg-black">
            <div className="max-w-5xl mx-auto space-y-24">
                {/* Governance Section */}
                <div className="text-left">
                    <h2 className="text-3xl md:text-5xl font-normal mb-10 bg-gradient-to-r from-[#60A5FA] to-[#2563EB] bg-clip-text text-transparent inline-block drop-shadow-[0_0_15px_rgba(37,99,235,0.4)] tracking-tight">
                        {t('governance.title')}
                    </h2>
                    <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
                        <p className="text-sm md:text-base text-white/60 font-light leading-relaxed">
                            {t('governance.text1')}
                        </p>
                        <p className="text-sm md:text-base text-white/40 font-light leading-relaxed">
                            {t('governance.text2')}
                        </p>
                        <div className="pt-6">
                            <SaleClosedBadge />
                        </div>
                    </div>
                </div>

                {/* Documentation Section */}
                <div className="text-left">
                    <h2 className="text-3xl md:text-5xl font-normal mb-10 bg-gradient-to-r from-[#60A5FA] to-[#2563EB] bg-clip-text text-transparent inline-block drop-shadow-[0_0_15px_rgba(37,99,235,0.4)] tracking-tight">
                        {t('technical.title')}
                    </h2>
                    <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
                        <p className="text-sm md:text-base text-white/60 font-light leading-relaxed">
                            {t('technical.text')}
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <a 
                                href="/whitepaper" 
                                className="px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all text-[11px] uppercase tracking-wider font-medium"
                            >
                                {t('technical.whitepaper')}
                            </a>
                            <Link href="/coming-soon" className="px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all text-[11px] uppercase tracking-wider font-medium">
                                {t('technical.pitchdeck')}
                            </Link>
                            <Link href="/coming-soon" className="px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-white/30 cursor-not-allowed text-[11px] uppercase tracking-wider font-medium">
                                {t('technical.audits')}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
