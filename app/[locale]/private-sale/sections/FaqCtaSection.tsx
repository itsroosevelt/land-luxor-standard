'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function FaqCtaSection() {
    const t = useTranslations('PrivateSale');
    const [activeFaq, setActiveFaq] = useState<number | null>(null);

    const toggleFaq = (index: number) => {
        setActiveFaq(activeFaq === index ? null : index);
    };


    return (
        <section id="aplicar" className="py-32 px-6 bg-black">
            <div className="max-w-5xl mx-auto">
                
                {/* FAQ Section */}
                <div>
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-normal mb-4 bg-gradient-to-r from-[#60A5FA] to-[#2563EB] bg-clip-text text-transparent inline-block drop-shadow-[0_0_15px_rgba(37,99,235,0.4)]">
                            {t('faq.title')}
                        </h2>
                        <p className="text-white/50 font-light text-sm">{t('faq.subtitle')}</p>
                    </div>
                    <div className="max-w-3xl mx-auto space-y-4">
                        {t.raw('faq.items').map((faq: any, idx: number) => (
                            <div key={idx} className="border-b border-white/10 overflow-hidden transition-colors">
                                <button
                                    onClick={() => toggleFaq(idx)}
                                    suppressHydrationWarning
                                    className="w-full text-left py-6 flex items-center justify-between focus:outline-none bg-transparent"
                                >
                                    <span className="font-normal text-lg pr-8">{faq.q}</span>
                                    <ChevronDown
                                        size={20}
                                        className={`text-white/40 transition-transform duration-300 flex-shrink-0 ${activeFaq === idx ? 'rotate-180 text-blue-400' : ''}`}
                                    />
                                </button>
                                <AnimatePresence>
                                    {activeFaq === idx && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                        >
                                            <div className="pb-6 text-white/60 text-sm leading-relaxed mt-2 font-light">
                                                {faq.a}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
