'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';

export default function SterlingPayClient() {
    const t = useTranslations('Footer');
    const es = useLocale() === 'es';

    return (
        <div className="min-h-screen bg-black flex items-center justify-center px-6 relative overflow-hidden font-sans">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1)_0%,transparent_70%)] pointer-events-none" />

            <div className="max-w-4xl text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
                >
                    <span className="text-blue-500 font-semibold uppercase tracking-[0.3em] text-[10px] mb-8 block">{es ? 'Proyecto en desarrollo' : 'Project in progress'}</span>
                    <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-medium tracking-tighter leading-[1.05]">
                        {t('link_integra')} <br/> 
                        <span className="text-white/20">{es ? 'Próximamente.' : 'Coming soon.'}</span>
                    </h1>
                    <p className="mt-8 text-white/40 text-sm md:text-base font-light max-w-lg mx-auto leading-relaxed">
                        {es ? 'Estamos construyendo Sterling Pay, una pasarela de pagos en Solana para que los comercios acepten LXR y otros activos digitales de forma rápida y segura. Todavía está en desarrollo.' : 'We are building Sterling Pay, a payment gateway on Solana so merchants can accept LXR and other digital assets quickly and safely. It is still in development.'}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 1.2 }}
                    className="mt-16"
                >
                    <Link href="/" className="px-8 py-3 bg-white/5 border border-white/10 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-all font-medium text-xs tracking-widest uppercase">
                        {es ? 'Volver al inicio' : 'Back to home'}
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}
