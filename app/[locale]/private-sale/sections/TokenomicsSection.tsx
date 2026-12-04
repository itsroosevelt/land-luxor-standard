'use client';

import React from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { DISTRIBUTION, percentOfSupply } from '@/lib/token/lxr';
import { getLuxorCopy } from '@/lib/token/copy';

const TEXT_COLOR: Record<string, string> = {
    'bg-blue-600': 'text-blue-400', 'bg-purple-600': 'text-purple-400', 'bg-indigo-600': 'text-indigo-400', 'bg-pink-600': 'text-pink-400',
    'bg-yellow-600': 'text-yellow-400', 'bg-green-600': 'text-green-400', 'bg-sky-400': 'text-sky-400', 'bg-orange-600': 'text-orange-400',
};

export function TokenomicsSection() {
    const t = useTranslations('PrivateSale.tokenomics');
    const locale = useLocale();
    const vaults = getLuxorCopy(locale).distribution.vaults;
    const numberLocale = locale === 'es' ? 'es-ES' : 'en-US';

    return (
        <section className="py-12 px-6 bg-black">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-normal mb-4 bg-gradient-to-r from-[#60A5FA] to-[#2563EB] bg-clip-text text-transparent inline-block drop-shadow-[0_0_15px_rgba(37,99,235,0.4)]">
                        {t('title')}
                    </h2>
                    <p className="text-white/60 max-w-2xl mx-auto font-light text-sm md:text-base">
                        {t('subtitle')}
                    </p>
                </div>

                <div className="space-y-1">
                    {/* Header Row */}
                    <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 text-[10px] uppercase tracking-[0.2em] text-white/30 border-b border-white/5">
                        <div className="col-span-5">{locale === 'es' ? 'Categoría / Descripción' : 'Category / Description'}</div>
                        <div className="col-span-4 text-right">{locale === 'es' ? 'Dirección del vault' : 'Vault address'}</div>
                        <div className="col-span-2 text-right">{locale === 'es' ? 'Tokens $LXR' : '$LXR tokens'}</div>
                        <div className="col-span-1 text-right">%</div>
                    </div>

                    {/* Items */}
                    {DISTRIBUTION.map((item, index) => (
                        <div key={index} className="group transition-all duration-300 hover:bg-white/[0.02]">
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center px-6 py-4 border-b border-white/5 last:border-0">
                                <div className="col-span-5 flex items-center gap-4">
                                    <div className={`w-1.5 h-1.5 rounded-full ${item.color}`} />
                                    <div>
                                        <h3 className="text-sm font-normal text-white">{vaults[item.id].label}</h3>
                                        <p className="text-white/40 font-light text-[11px] mt-0.5">{vaults[item.id].desc}</p>
                                    </div>
                                </div>
                                <div className="col-span-4 hidden md:block">
                                    <p className="text-white/20 font-mono text-[10px] truncate max-w-[200px] ml-auto text-right hover:text-white/40 transition-colors">
                                        {item.address}
                                    </p>
                                </div>
                                <div className="col-span-2 text-right">
                                    <p className={`text-sm font-normal ${TEXT_COLOR[item.color] ?? 'text-white'}`}>{item.amount.toLocaleString(numberLocale)}</p>
                                </div>
                                <div className="col-span-1 text-right">
                                    <p className="text-white text-sm font-normal">{percentOfSupply(item.amount)}%</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
