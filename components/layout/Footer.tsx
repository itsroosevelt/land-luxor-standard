'use client';

import React from 'react';
import { EMAIL, PHONE, ADDRESS } from '@/lib/contact';
import { Link } from '@/i18n/routing';
import { useTranslations, useLocale } from 'next-intl';
import LanguageSwitcher from '../features/LanguageSwitcher';
import { getSocialLinks } from '@/lib/social-links';
import { RiskNotice } from '@/components/legal/RiskNotice';

export default function Footer() {
    const t = useTranslations('Navbar');
    const tf = useTranslations('Footer');
    const tc = useTranslations('Common');
    const tl = useTranslations('Legal');

    const socialLinks = getSocialLinks(t('docs'));

    type FooterLink = { name: string; href: string; target?: string };

    const footerSections: (
        | { title: string; links: FooterLink[] }
        | {
              title: string;
              type: 'assets';
              assets: FooterLink[];
              ecosystemSubtitle: string;
              ecosystemLinks: FooterLink[];
          }
    )[] = [
        {
            title: tf('col_project_title'),
            links: [
                { name: t('team'), href: '/team' },
                { name: t('roadmap'), href: '/roadmap' },
                { name: tl('f.token_sheet'), href: '/luxor' },
                { name: t('community'), href: '/community' },
                { name: tl('f.airdrop'), href: '/airdrop' },
                { name: tl('f.careers'), href: '/careers' },
            ]
        },
        {
            title: tf('col_assets_title'),
            type: 'assets',
            assets: [
                { name: tf('asset_lxr'), href: '/luxor' },
                { name: tf('asset_lxro'), href: '/lux-origin' },
                { name: tf('asset_xls'), href: '/excelsior' },
                { name: tf('asset_usdx'), href: '/stablecoin' },
            ],
            ecosystemSubtitle: tf('col_ecosystem_subtitle'),
            ecosystemLinks: [
                { name: tf('eco_luxor_pay'), href: '/luxor-pay' },
                { name: tf('eco_royalty'), href: '/coming-soon' },
                { name: tf('eco_glasses'), href: '/intelligent-glasses' },
                { name: tf('eco_rai'), href: 'https://www.byroosevelt.com/', target: '_blank' },
            ],
        },
        {
            title: t('tokenomics'),
            links: [
                { name: tl('footer.distribution'), href: '/luxor#distribution' },
                { name: tl('footer.fee'), href: '/luxor#fee' },
                { name: tl('footer.emission'), href: '/luxor#emission' },
                { name: tl('footer.launch'), href: '/luxor#launch-security' },
                { name: tl('footer.vesting'), href: '/luxor#vesting' },
                { name: tl('footer.addresses'), href: '/luxor#addresses' },
            ]
        },
        {
            title: t('utility'),
            links: [
                { name: tl('footer.pay_roosevelt'), href: '/luxor#utility' },
                { name: tl('footer.pay_royalty'), href: '/luxor#utility' },
                { name: tl('footer.pay_sterling'), href: '/luxor#utility' },
                { name: tl('footer.holder_benefits'), href: '/luxor#utility' },
            ]
        },
        {
            title: tl('f.security_title'),
            links: [
                { name: tl('links.transparency'), href: '/transparency' },
                { name: tl('links.audit_pending'), href: '/risks' },
                { name: tl('links.privacy'), href: '/privacy' },
                { name: tl('links.terms'), href: '/terms' },
                { name: tl('links.disclaimer'), href: '/disclaimer' },
                { name: tl('links.risks'), href: '/risks' },
            ]
        },
        {
            title: tl('f.onchain_title'),
            links: [
                { name: "Solscan", href: 'https://solscan.io/token/LXRSE83i1qPHw84vxhnsdF99Mkrgm4hEUi5up4GGGdM', target: '_blank' },
                { name: "Squads (Multisig)", href: 'https://solscan.io/account/DEAhLQAFp39AvE5eiU47CRfPCnbjW9AW9Yjov5qDDXtC', target: '_blank' },
                { name: "RugCheck", href: 'https://rugcheck.xyz/tokens/LXRSE83i1qPHw84vxhnsdF99Mkrgm4hEUi5up4GGGdM', target: '_blank' },
                { name: "DexScreener", href: 'https://dexscreener.com/solana/LXRSE83i1qPHw84vxhnsdF99Mkrgm4hEUi5up4GGGdM', target: '_blank' },
                { name: "Jupiter (Swap)", href: 'https://jup.ag/swap/USDC-LXRSE83i1qPHw84vxhnsdF99Mkrgm4hEUi5up4GGGdM', target: '_blank' },
                { name: "Meteora", href: 'https://www.meteora.ag/', target: '_blank' },
                { name: "Streamflow", href: 'https://app.streamflow.finance/', target: '_blank' },
                { name: "Phantom Wallet", href: 'https://phantom.app/', target: '_blank' },
            ]
        },
        {
            title: tl('f.company_title'),
            links: [
                { name: 'Luxor Intelligence LLC', href: '/terms' },
                { name: `${tl('f.contact')} · ${EMAIL.hello}`, href: `mailto:${EMAIL.hello}` },
                { name: `${tl('f.support')} · ${EMAIL.support}`, href: `mailto:${EMAIL.support}` },
                { name: `${tl('f.partners')} · ${EMAIL.partners}`, href: `mailto:${EMAIL.partners}` },
                { name: `${tl('f.press')} · ${EMAIL.press}`, href: `mailto:${EMAIL.press}` },
                { name: `${tl('f.security')} · ${EMAIL.security}`, href: `mailto:${EMAIL.security}` },
                { name: PHONE, href: `tel:${PHONE}` },
                { name: ADDRESS, href: 'https://maps.google.com/?q=470+W+200+N,+Salt+Lake+City,+UT+84103', target: '_blank' },
            ]
        }
    ];

    return (
        <footer className="bg-black text-white pt-24 pb-12 overflow-hidden border-t border-white/5">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12">

                {/* 1. Header Row - Follow Us & Newsletter */}
                <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20 pb-16 border-b border-white/5">
                    {/* Left side: Socials */}
                    <div className="flex items-center gap-8 mb-2 lg:mb-0">
                        <span className="text-white/30 font-sans text-[10px] tracking-[0.2em] uppercase font-bold">{tf('followUs')}</span>
                        <div className="flex items-center gap-6">
                            {socialLinks.map((social, i) => (
                                <a
                                    key={i}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white/40 hover:text-white transition-all transform hover:scale-110"
                                    aria-label={social.name}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Right side: Newsletter Section */}
                    <div className="flex flex-col gap-5 w-full max-w-[440px]">
                        <div className="space-y-1">
                            <h3 className="text-white text-lg font-sans font-medium tracking-tight">{tf('newsletter_title')}</h3>
                            <p className="text-white/40 text-xs leading-relaxed">{tf('newsletter_desc')}</p>
                        </div>
                        <div className="flex flex-wrap gap-2 w-full">
                            <a href="https://t.me/luxorstandard" target="_blank" rel="noopener noreferrer" className="bg-white text-black rounded-full px-7 py-2.5 text-xs font-bold hover:bg-white/90 active:scale-95 transition-all">
                                Telegram
                            </a>
                            <a href="https://x.com/luxor_standard" target="_blank" rel="noopener noreferrer" className="border border-white/15 text-white rounded-full px-7 py-2.5 text-xs font-bold hover:border-white/40 transition-all">
                                X
                            </a>
                            <Link href="/community" className="border border-white/15 text-white rounded-full px-7 py-2.5 text-xs font-bold hover:border-white/40 transition-all">
                                {tf('newsletter_cta')}
                            </Link>
                        </div>
                    </div>
                </div>

                {/* 2. Main content area: Slogan (Left) + Grid (Right) */}
                <div className="flex flex-col lg:flex-row gap-x-12 gap-y-20 mb-32">
                    {/* Left Side: Slogan */}
                    <div className="lg:w-1/4">
                        <h2 className="text-2xl md:text-3xl font-sans font-medium tracking-tight leading-tight sticky top-24 text-white">
                            {tf('slogan_1')} <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">{tf('slogan_2')}</span> <br />
                            {tf('slogan_3')}
                        </h2>
                    </div>

                    {/* Right Side: Columns in a Grid */}
                    <div className="lg:w-3/4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-20">
                            {footerSections.map((section, idx) => (
                                <div key={idx} className="flex flex-col gap-6">
                                    <div>
                                        <h3 className="text-white text-lg font-sans font-medium mb-3">{section.title}</h3>
                                    </div>
                                    {'links' in section ? (
                                        <ul className="flex flex-col gap-4">
                                            {section.links.map((link, lIdx) => {
                                                const isHighlight =
                                                    link.name === tf('eco_rai') ||
                                                    link.name === 'Roosevelt Super Intelligence (SI)' ||
                                                    link.name === tf('link_autonomous');
                                                return (
                                                    <li key={lIdx}>
                                                        <Link
                                                            href={link.href}
                                                            target={link.target}
                                                            className={`${isHighlight
                                                                ? 'bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent font-bold'
                                                                : 'text-white/60 hover:text-white'
                                                                } text-sm font-sans transition-colors flex items-center gap-2 group decoration-transparent`}
                                                        >
                                                            {link.name}
                                                        </Link>
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    ) : (
                                        <>
                                            <ul className="flex flex-col gap-4">
                                                {section.assets.map((link, lIdx) => (
                                                    <li key={`asset-${lIdx}`}>
                                                        <Link
                                                            href={link.href}
                                                            target={link.target}
                                                            className="text-white/60 hover:text-white text-sm font-sans transition-colors"
                                                        >
                                                            {link.name}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                            <div className="pt-2">
                                                <h4 className="text-white/40 text-xs font-sans font-medium uppercase tracking-wider mb-4">
                                                    {section.ecosystemSubtitle}
                                                </h4>
                                                <ul className="flex flex-col gap-4">
                                                    {section.ecosystemLinks.map((link, lIdx) => {
                                                        const isHighlight =
                                                            link.name === tf('eco_rai') ||
                                                            link.name === 'Roosevelt Super Intelligence (SI)' ||
                                                            link.name === tf('link_autonomous');
                                                        return (
                                                            <li key={`eco-${lIdx}`}>
                                                                <Link
                                                                    href={link.href}
                                                                    target={link.target}
                                                                    className={`${isHighlight
                                                                        ? 'bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent font-bold'
                                                                        : 'text-white/60 hover:text-white'
                                                                        } text-sm font-sans transition-colors`}
                                                                >
                                                                    {link.name}
                                                                </Link>
                                                            </li>
                                                        );
                                                    })}
                                                </ul>
                                            </div>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Accepted In Ecosystem Section */}
                        <div className="mt-28 pt-16 border-t border-white/5">
                            <h4 className="text-white/30 text-[10px] tracking-[0.2em] uppercase font-bold mb-10">
                                {tf('accepted_in')}
                            </h4>
                            <div className="flex flex-wrap items-center gap-x-16 gap-y-10">
                                <span className="text-white/20 text-2xl font-black tracking-tighter hover:text-white transition-colors cursor-default select-none">METEORA</span>
                                <span className="text-white/20 text-2xl font-black tracking-tighter hover:text-white transition-colors cursor-default select-none">SOLANA</span>
                                <span className="text-white/20 text-2xl font-black tracking-tighter hover:text-white transition-colors cursor-default select-none">STREAMFLOW</span>
                                <span className="text-white/20 text-2xl font-black tracking-tighter hover:text-white transition-colors cursor-default select-none">SQUADS</span>
                            </div>
                        </div>
                    </div>
                </div>

                <RiskNotice className="pb-12" />

                {/* 4. Bottom Row */}
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    {/* Logo Area */}
                    <div className="flex items-center gap-3 group cursor-default">
                        <img
                            src="/assets/icons/luxor-logo.png"
                            alt="Luxor Standard"
                            className="w-8 h-8 rounded-full object-cover group-hover:rotate-12 transition-transform duration-500"
                        />
                        <span className="text-lg font-sans font-medium tracking-tighter">Luxor Standard</span>
                    </div>

                    {/* Secondary Navigation */}
                    <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-xs font-sans text-white/40">
                        <Link href="/about" className="hover:text-white transition-colors">{tf('about')}</Link>
                        <Link href="/products" className="hover:text-white transition-colors">{t('ecosystem')}</Link>
                        <Link href="/privacy" className="hover:text-white transition-colors">{tf('privacy')}</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">{tf('terms')}</Link>
                        <Link href="/disclaimer" className="hover:text-white transition-colors">{tl('links.disclaimer')}</Link>
                        <Link href="/risks" className="hover:text-white transition-colors">{tl('links.risks')}</Link>
                        <span className="md:ml-4 flex items-center gap-1">
                            © 2026 Luxor Intelligence LLC · {tf('copyright')}
                        </span>
                    </div>

                    <LanguageSwitcher />
                </div>
            </div>
        </footer>
    );
}
