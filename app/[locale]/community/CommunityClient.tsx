'use client';

import { Twitter, Send, MessageCircle, Instagram } from 'lucide-react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { RiskNotice } from '@/components/legal/RiskNotice';

const T = {
    en: {
        title: 'Luxor community', subtitle: 'Official channels of Luxor Standard (LXR). These are the same channels listed in the LXR token metadata.',
        x: 'Official announcements.', telegram: 'Chat with the community and the team.', discord: 'Community conversation and support.', instagram: 'News and ecosystem content.',
        warnTitle: 'Stay safe', warn: 'The team will never send you a private message asking for your seed phrase, a payment or a "verification". Only trust links published on this website.',
        sheetTitle: 'LXR technical sheet', sheet: 'Token facts, official addresses, launch security and live on-chain transparency.', sheetCta: 'View the technical sheet',
    },
    es: {
        title: 'Comunidad Luxor', subtitle: 'Canales oficiales de Luxor Standard (LXR). Son los mismos canales que figuran en la metadata del token LXR.',
        x: 'Anuncios oficiales.', telegram: 'Conversa con la comunidad y el equipo.', discord: 'Conversación de la comunidad y soporte.', instagram: 'Noticias y contenido del ecosistema.',
        warnTitle: 'Protégete', warn: 'El equipo nunca te escribirá por privado para pedirte tu frase semilla, un pago o una "verificación". Confía solo en los enlaces publicados en esta web.',
        sheetTitle: 'Ficha técnica de LXR', sheet: 'Datos del token, direcciones oficiales, seguridad del lanzamiento y transparencia on-chain en vivo.', sheetCta: 'Ver la ficha técnica',
    },
};

export default function CommunityPage() {
    const t = T[useLocale() === 'es' ? 'es' : 'en'];
    return (
        <div className="min-h-screen bg-black pt-32 pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-5xl font-bold text-white mb-6">{t.title}</h1>
                <p className="text-xl text-gray-400 mb-16 max-w-2xl mx-auto">{t.subtitle}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16">
                    <SocialCard icon={<Twitter size={40} />} name="X" desc={t.x} link="https://x.com/luxor_standard" color="hover:text-blue-400" />
                    <SocialCard icon={<Send size={40} />} name="Telegram" desc={t.telegram} link="https://t.me/luxorstandard" color="hover:text-blue-300" />
                    <SocialCard icon={<MessageCircle size={40} />} name="Discord" desc={t.discord} link="https://discord.gg/pFgcmV45yn" color="hover:text-purple-400" />
                    <SocialCard icon={<Instagram size={40} />} name="Instagram" desc={t.instagram} link="https://www.instagram.com/luxor_standard/" color="hover:text-pink-400" />
                </div>

                <div className="max-w-3xl mx-auto mb-16 p-6 rounded-2xl bg-amber-500/10 border border-amber-400/20 text-left">
                    <h2 className="text-sm font-semibold uppercase tracking-widest text-amber-300 mb-2">{t.warnTitle}</h2>
                    <p className="text-amber-100/80 text-sm leading-relaxed">{t.warn}</p>
                </div>

                <div className="p-12 rounded-3xl bg-gradient-to-r from-blue-900/20 to-indigo-900/20 border border-white/10">
                    <h2 className="text-3xl font-bold text-white mb-4">{t.sheetTitle}</h2>
                    <p className="text-gray-400 mb-8 max-w-lg mx-auto">{t.sheet}</p>
                    <Link href="/luxor" className="inline-block px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors">{t.sheetCta}</Link>
                </div>

                <RiskNotice className="mt-16" />
            </div>
        </div>
    );
}

function SocialCard({ icon, name, desc, link, color }: { icon: React.ReactNode; name: string; desc: string; link: string; color: string }) {
    return (
        <a href={link} target="_blank" rel="noopener noreferrer" className={`p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group ${color}`}>
            <div className="mb-4 text-gray-400 group-hover:text-inherit transition-colors flex justify-center">{icon}</div>
            <h3 className="text-xl font-bold text-white mb-2">{name}</h3>
            <p className="text-gray-400 text-sm">{desc}</p>
        </a>
    );
}
