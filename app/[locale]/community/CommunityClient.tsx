'use client';

import Image from 'next/image';
import { useLocale } from 'next-intl';
import { ArrowUpRight, ShieldAlert, ShieldCheck, Mail } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { RiskNotice } from '@/components/legal/RiskNotice';
import { XIcon, InstagramIcon, DiscordIcon, TelegramIcon } from '@/lib/social-icons';
import { EMAIL } from '@/lib/contact';
import { LXR } from '@/lib/token/lxr';

const CHANNELS = [
    { id: 'x', name: 'X', handle: '@luxor_standard', href: 'https://x.com/luxor_standard', Icon: XIcon, glow: 'from-white/20', ring: 'group-hover:border-white/40', tint: 'text-white' },
    { id: 'telegram', name: 'Telegram', handle: 't.me/luxorstandard', href: 'https://t.me/luxorstandard', Icon: TelegramIcon, glow: 'from-[#229ED9]/30', ring: 'group-hover:border-[#229ED9]/60', tint: 'text-[#229ED9]' },
    { id: 'discord', name: 'Discord', handle: 'discord.gg/pFgcmV45yn', href: 'https://discord.gg/pFgcmV45yn', Icon: DiscordIcon, glow: 'from-[#5865F2]/30', ring: 'group-hover:border-[#5865F2]/60', tint: 'text-[#5865F2]' },
    { id: 'instagram', name: 'Instagram', handle: '@luxor_standard', href: 'https://www.instagram.com/luxor_standard/', Icon: InstagramIcon, glow: 'from-[#E1306C]/30', ring: 'group-hover:border-[#E1306C]/60', tint: 'text-[#E1306C]' },
] as const;

type ChannelId = (typeof CHANNELS)[number]['id'];

const T = {
    en: {
        eyebrow: 'Official community',
        title: 'Join the Luxor Standard community',
        subtitle: 'News, launch updates and conversation with the team. These are the only official channels, the same ones listed in the LXR token metadata.',
        channels: {
            x: 'Official announcements and launch news.',
            telegram: 'Live chat with the community and the team.',
            discord: 'Community conversation, questions and support.',
            instagram: 'Ecosystem news, products and behind the scenes.',
        } as Record<ChannelId, string>,
        open: 'Open',
        verifyTitle: 'How to verify you are in the right place',
        verify: [
            'The website is luxorstandard.com. Any other domain is not ours.',
            'The only LXR mint address is the one below. Always check it before buying.',
            'Official emails always end in @luxorstandard.com.',
            'Announcements are published on X first and repeated on the other channels.',
        ],
        mint: 'LXR mint address',
        warnTitle: 'The team will never',
        warn: [
            'Send you a private message first.',
            'Ask for your seed phrase or private key.',
            'Ask you to send tokens or money to "verify" a wallet or claim a reward.',
            'Offer you a private price, a presale or guaranteed returns.',
        ],
        contactTitle: 'Contact',
        contact: 'For support write to',
        press: 'Press and media',
        sheetTitle: 'LXR technical sheet',
        sheet: 'Token facts, official addresses, launch security and live on-chain transparency.',
        sheetCta: 'View the technical sheet',
        transparency: 'Live transparency',
    },
    es: {
        eyebrow: 'Comunidad oficial',
        title: 'Únete a la comunidad de Luxor Standard',
        subtitle: 'Noticias, novedades del lanzamiento y conversación con el equipo. Estos son los únicos canales oficiales, los mismos que figuran en la metadata del token LXR.',
        channels: {
            x: 'Anuncios oficiales y noticias del lanzamiento.',
            telegram: 'Chat en vivo con la comunidad y el equipo.',
            discord: 'Conversación de la comunidad, preguntas y soporte.',
            instagram: 'Noticias del ecosistema, productos y detrás de cámaras.',
        } as Record<ChannelId, string>,
        open: 'Abrir',
        verifyTitle: 'Cómo comprobar que estás en el lugar correcto',
        verify: [
            'La web es luxorstandard.com. Cualquier otro dominio no es nuestro.',
            'La única dirección del mint de LXR es la de abajo. Revísala siempre antes de comprar.',
            'Los correos oficiales siempre terminan en @luxorstandard.com.',
            'Los anuncios se publican primero en X y se repiten en los demás canales.',
        ],
        mint: 'Dirección del mint de LXR',
        warnTitle: 'El equipo nunca',
        warn: [
            'Te escribirá primero por privado.',
            'Te pedirá tu frase semilla o tu clave privada.',
            'Te pedirá enviar tokens o dinero para "verificar" una wallet o reclamar un premio.',
            'Te ofrecerá un precio privado, una preventa o ganancias garantizadas.',
        ],
        contactTitle: 'Contacto',
        contact: 'Para soporte escribe a',
        press: 'Prensa y medios',
        sheetTitle: 'Ficha técnica de LXR',
        sheet: 'Datos del token, direcciones oficiales, seguridad del lanzamiento y transparencia on-chain en vivo.',
        sheetCta: 'Ver la ficha técnica',
        transparency: 'Transparencia en vivo',
    },
};

export default function CommunityPage() {
    const t = T[useLocale() === 'es' ? 'es' : 'en'];

    return (
        <main className="relative min-h-screen bg-black text-white font-sans overflow-hidden">
            <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.18)_0%,rgba(168,85,247,0.10)_35%,transparent_70%)]" />

            <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-32 pb-16 text-center">
                <Image src="/assets/icons/luxor-logo.png" alt="Luxor Standard" width={112} height={112} priority className="mx-auto mb-8 rounded-full shadow-[0_0_80px_rgba(99,102,241,0.35)]" />
                <p className="text-[11px] uppercase tracking-[0.3em] text-blue-300/80 mb-5">{t.eyebrow}</p>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight leading-[1.05] max-w-3xl mx-auto">{t.title}</h1>
                <p className="mt-6 text-white/55 text-base md:text-lg font-light max-w-2xl mx-auto leading-relaxed">{t.subtitle}</p>
            </section>

            <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pb-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                    {CHANNELS.map(({ id, name, handle, href, Icon, glow, ring, tint }) => (
                        <a
                            key={id}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.05] ${ring}`}
                        >
                            <div className={`pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gradient-to-br ${glow} to-transparent opacity-60 blur-2xl transition-opacity group-hover:opacity-100`} />
                            <div className="relative flex items-start gap-5">
                                <div className={`shrink-0 w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center ${tint}`}>
                                    <Icon size={26} />
                                </div>
                                <div className="flex-1 min-w-0 text-left">
                                    <div className="flex items-center justify-between gap-3">
                                        <h2 className="text-xl font-medium">{name}</h2>
                                        <span className="inline-flex items-center gap-1 text-xs text-white/40 group-hover:text-white transition-colors">
                                            {t.open} <ArrowUpRight size={14} />
                                        </span>
                                    </div>
                                    <p className="font-mono text-xs text-white/40 mt-1 truncate">{handle}</p>
                                    <p className="text-white/60 text-sm mt-3 leading-relaxed">{t.channels[id]}</p>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </section>

            <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="rounded-3xl border border-emerald-400/20 bg-emerald-400/[0.04] p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-5">
                        <ShieldCheck className="text-emerald-300" size={22} />
                        <h2 className="text-lg font-medium">{t.verifyTitle}</h2>
                    </div>
                    <ul className="space-y-3 text-sm text-white/65 leading-relaxed list-disc pl-5">
                        {t.verify.map((v) => <li key={v}>{v}</li>)}
                    </ul>
                    <div className="mt-6 rounded-2xl bg-black/40 border border-white/10 p-4">
                        <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">{t.mint}</div>
                        <code className="font-mono text-xs text-emerald-200 break-all">{LXR.mint}</code>
                    </div>
                </div>
                <div className="rounded-3xl border border-red-400/20 bg-red-500/[0.05] p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-5">
                        <ShieldAlert className="text-red-300" size={22} />
                        <h2 className="text-lg font-medium">{t.warnTitle}</h2>
                    </div>
                    <ul className="space-y-3 text-sm text-white/65 leading-relaxed list-disc pl-5">
                        {t.warn.map((v) => <li key={v}>{v}</li>)}
                    </ul>
                    <div className="mt-6 flex items-start gap-3 text-sm text-white/60">
                        <Mail size={18} className="shrink-0 mt-0.5 text-white/40" />
                        <p>
                            {t.contact} <a href={`mailto:${EMAIL.support}`} className="text-white hover:text-blue-300">{EMAIL.support}</a>
                            <br />
                            {t.press}: <a href={`mailto:${EMAIL.press}`} className="text-white hover:text-blue-300">{EMAIL.press}</a>
                        </p>
                    </div>
                </div>
            </section>

            <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pb-24">
                <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-blue-900/25 via-indigo-900/20 to-fuchsia-900/20 p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-medium mb-3">{t.sheetTitle}</h2>
                        <p className="text-white/55 max-w-lg">{t.sheet}</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Link href="/luxor" className="px-7 py-3 rounded-full bg-white text-black text-sm font-semibold hover:bg-zinc-200 transition-colors">{t.sheetCta}</Link>
                        <Link href="/transparency" className="px-7 py-3 rounded-full border border-white/20 text-sm font-semibold hover:border-white/50 transition-colors">{t.transparency}</Link>
                    </div>
                </div>
                <RiskNotice className="mt-16" />
            </section>
        </main>
    );
}
