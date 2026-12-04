'use client';

import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useLocale } from 'next-intl';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import LanguageSwitcher from '../features/LanguageSwitcher';
import { RiskNotice } from '@/components/legal/RiskNotice';
import { XIcon, TelegramIcon, DiscordIcon, InstagramIcon } from '@/lib/social-icons';
import { EMAIL, PHONE, PHONE_DISPLAY, ADDRESS } from '@/lib/contact';
import { LINKS, LXR, SQUADS } from '@/lib/token/lxr';

type FooterLink = { name: string; href: string; external?: boolean; badge?: string };

const SOCIALS = [
    { name: 'X', href: 'https://x.com/luxor_standard', Icon: XIcon },
    { name: 'Telegram', href: 'https://t.me/luxorstandard', Icon: TelegramIcon },
    { name: 'Discord', href: 'https://discord.gg/pFgcmV45yn', Icon: DiscordIcon },
    { name: 'Instagram', href: 'https://www.instagram.com/luxor_standard/', Icon: InstagramIcon },
];

export default function Footer() {
    const es = useLocale() === 'es';
    const L = (en: string, esText: string) => (es ? esText : en);
    const soon = L('Soon', 'Pronto');
    const future = L('Future', 'Futuro');

    const columns: { title: string; links: FooterLink[] }[] = [
        {
            title: L('Token', 'Token'),
            links: [
                { name: L('LXR technical sheet', 'Ficha técnica de LXR'), href: '/luxor' },
                { name: L('Distribution', 'Distribución'), href: '/luxor#distribution' },
                { name: L('Transfer fee', 'Comisión de transferencia'), href: '/luxor#fee' },
                { name: L('Emission', 'Emisión'), href: '/luxor#emission' },
                { name: L('Launch security', 'Seguridad del lanzamiento'), href: '/luxor#launch-security' },
                { name: L('Official addresses', 'Direcciones oficiales'), href: '/luxor#addresses' },
                { name: L('Live transparency', 'Transparencia en vivo'), href: '/transparency' },
            ],
        },
        {
            title: L('Ecosystem', 'Ecosistema'),
            links: [
                { name: 'Roosevelt Super Intelligence (RSI)', href: 'https://www.byroosevelt.com/', external: true },
                { name: L('Royalty · crypto wallet', 'Royalty · wallet cripto'), href: '/coming-soon', badge: soon },
                { name: 'Sterling Pay', href: '/sterling-pay', badge: soon },
                { name: L('RSI Glasses', 'Gafas RSI'), href: '/intelligent-glasses', badge: soon },
                { name: 'Luxor Origin (LXRO)', href: '/lux-origin', badge: future },
                { name: 'Excelsior (XLS)', href: '/excelsior', badge: future },
                { name: 'Stablecoin (USDX)', href: '/stablecoin', badge: future },
            ],
        },
        {
            title: L('Company', 'Empresa'),
            links: [
                { name: L('Team', 'Equipo'), href: '/team' },
                { name: L('Roadmap', 'Hoja de ruta'), href: '/roadmap' },
                { name: L('Community', 'Comunidad'), href: '/community' },
                { name: 'Airdrop', href: '/airdrop' },
                { name: L('Careers', 'Empleo'), href: '/careers' },
                { name: L('Private sale (closed)', 'Venta privada (cerrada)'), href: '/private-sale' },
            ],
        },
        {
            title: L('Legal', 'Legal'),
            links: [
                { name: L('Terms of use', 'Términos de uso'), href: '/terms' },
                { name: L('Privacy policy', 'Política de privacidad'), href: '/privacy' },
                { name: L('Disclaimer', 'Aviso legal'), href: '/disclaimer' },
                { name: L('Risk disclosure', 'Riesgos'), href: '/risks' },
                { name: L('Audit: pending', 'Auditoría: pendiente'), href: '/risks' },
            ],
        },
        {
            title: 'On-chain',
            links: [
                { name: 'Solscan', href: LINKS.solscanToken, external: true },
                { name: L('Squads multisig', 'Multisig de Squads'), href: LINKS.solscanAccount(SQUADS.multisig), external: true },
                { name: 'RugCheck', href: LINKS.rugcheck, external: true },
                { name: 'DexScreener', href: LINKS.dexscreener, external: true },
                { name: 'Jupiter', href: LINKS.jupiterSwap, external: true },
                { name: 'Meteora', href: LINKS.meteora, external: true },
                { name: 'Streamflow', href: LINKS.streamflow, external: true },
            ],
        },
    ];

    const contacts = [
        { label: L('General', 'General'), email: EMAIL.hello },
        { label: L('Support', 'Soporte'), email: EMAIL.support },
        { label: L('Partners & merchants', 'Alianzas y comercios'), email: EMAIL.partners },
        { label: L('Press', 'Prensa'), email: EMAIL.press },
        { label: L('Security reports', 'Reportes de seguridad'), email: EMAIL.security },
    ];

    const linkCls = 'text-sm text-white/55 hover:text-white transition-colors';

    return (
        <footer className="relative bg-black text-white font-sans border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
                {/* Brand + community */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
                    <div className="lg:col-span-5">
                        <Link href="/" className="inline-flex items-center gap-3">
                            <Image src="/assets/icons/luxor-logo.png" alt="Luxor Standard" width={44} height={44} className="rounded-full" />
                            <span className="text-xl font-semibold tracking-tight">Luxor Standard</span>
                        </Link>
                        <p className="mt-5 text-sm text-white/55 leading-relaxed max-w-md">
                            {L(
                                'The utility token of the Luxor ecosystem on Solana. Pay for and access Roosevelt Super Intelligence, Royalty, Sterling Pay and RSI Glasses with one token.',
                                'El token de utilidad del ecosistema Luxor en Solana. Paga y accede a Roosevelt Super Intelligence, Royalty, Sterling Pay y las gafas RSI con un solo token.'
                            )}
                        </p>
                        <div className="mt-6 flex items-center gap-2">
                            {SOCIALS.map(({ name, href, Icon }) => (
                                <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}
                                    className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 transition-colors">
                                    <Icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>
                    <div className="lg:col-span-7 lg:pl-10">
                        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-blue-950/40 via-white/[0.02] to-fuchsia-950/30 p-6 md:p-8">
                            <h3 className="text-lg md:text-xl font-semibold">{L('Follow the January 2027 launch', 'Sigue el lanzamiento de enero de 2027')}</h3>
                            <p className="mt-2 text-sm text-white/55 leading-relaxed">
                                {L(
                                    'Announcements are published only on luxorstandard.com and on the official channels listed in the LXR token metadata.',
                                    'Los anuncios se publican solo en luxorstandard.com y en los canales oficiales que figuran en la metadata del token LXR.'
                                )}
                            </p>
                            <div className="mt-5 flex flex-wrap gap-2">
                                <a href="https://t.me/luxorstandard" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 h-10 rounded-full bg-white text-black text-sm font-semibold hover:bg-zinc-200">
                                    <TelegramIcon size={15} /> Telegram
                                </a>
                                <a href="https://x.com/luxor_standard" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 h-10 rounded-full border border-white/20 text-sm font-semibold hover:border-white/50">
                                    <XIcon size={13} /> X
                                </a>
                                <Link href="/community" className="inline-flex items-center gap-1.5 px-5 h-10 rounded-full border border-white/20 text-sm font-semibold hover:border-white/50">
                                    {L('All channels', 'Todos los canales')} <ArrowUpRight size={14} />
                                </Link>
                            </div>
                            <div className="mt-6 pt-5 border-t border-white/10">
                                <div className="text-[11px] uppercase tracking-[0.14em] text-white/40 mb-1">{L('Official LXR mint', 'Mint oficial de LXR')}</div>
                                <a href={LINKS.solscanToken} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-white/75 hover:text-white break-all">{LXR.mint}</a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Link columns */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-12 py-16 border-b border-white/10">
                    {columns.map((col) => (
                        <div key={col.title}>
                            <h3 className="text-sm font-semibold text-white mb-5">{col.title}</h3>
                            <ul className="space-y-3">
                                {col.links.map((l) => (
                                    <li key={l.name + l.href}>
                                        {l.external ? (
                                            <a href={l.href} target="_blank" rel="noopener noreferrer" className={`${linkCls} inline-flex items-center gap-1`}>
                                                {l.name} <ArrowUpRight size={12} className="opacity-50" />
                                            </a>
                                        ) : (
                                            <Link href={l.href} className={`${linkCls} inline-flex items-center gap-2`}>
                                                {l.name}
                                                {l.badge && <span className="text-[10px] font-semibold uppercase tracking-wider text-white/35 border border-white/10 rounded-full px-1.5 py-0.5">{l.badge}</span>}
                                            </Link>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Contact */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-14 border-b border-white/10">
                    <div className="lg:col-span-4">
                        <h3 className="text-sm font-semibold text-white mb-5">Luxor Intelligence LLC</h3>
                        <ul className="space-y-3 text-sm text-white/55">
                            <li className="flex items-start gap-3">
                                <MapPin size={16} className="mt-0.5 shrink-0 text-white/35" />
                                <a href="https://maps.google.com/?q=470+W+200+N,+Salt+Lake+City,+UT+84103" target="_blank" rel="noopener noreferrer" className="hover:text-white">{ADDRESS}, USA</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={16} className="shrink-0 text-white/35" />
                                <a href={`tel:${PHONE}`} className="hover:text-white">{PHONE_DISPLAY}</a>
                            </li>
                        </ul>
                    </div>
                    <div className="lg:col-span-8">
                        <h3 className="text-sm font-semibold text-white mb-5">{L('Contact', 'Contacto')}</h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                            {contacts.map((c) => (
                                <li key={c.email} className="flex items-center gap-3 text-sm min-w-0">
                                    <Mail size={15} className="shrink-0 text-white/35" />
                                    <span className="text-white/40 shrink-0">{c.label}</span>
                                    <a href={`mailto:${c.email}`} className="text-white/75 hover:text-white truncate">{c.email}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Built with */}
                <div className="py-10 flex flex-col md:flex-row md:items-center gap-6 border-b border-white/10">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/35">{L('Built with', 'Construido con')}</span>
                    <div className="flex flex-wrap items-center gap-x-10 gap-y-3 text-white/35 font-semibold tracking-tight">
                        {['Solana', 'Token-2022', 'Squads', 'Meteora', 'Streamflow'].map((n) => <span key={n}>{n}</span>)}
                    </div>
                </div>

                <RiskNotice className="py-10" />

                {/* Bottom */}
                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs text-white/40">
                    <span>© 2026 Luxor Intelligence LLC. {L('All rights reserved.', 'Todos los derechos reservados.')}</span>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                        <Link href="/terms" className="hover:text-white">{L('Terms', 'Términos')}</Link>
                        <Link href="/privacy" className="hover:text-white">{L('Privacy', 'Privacidad')}</Link>
                        <Link href="/risks" className="hover:text-white">{L('Risks', 'Riesgos')}</Link>
                        <LanguageSwitcher />
                    </div>
                </div>
            </div>
        </footer>
    );
}
