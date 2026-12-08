'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import {
    Activity, BarChart3, CheckCircle2, Clock, Copy, ExternalLink, Info,
    KeyRound, Lock, PieChart, RefreshCcw, Search, ShieldCheck, ShieldOff, Wrench, Zap,
} from 'lucide-react';
import { RiskNotice } from '@/components/legal/RiskNotice';
import { DISTRIBUTION, EMISSION, FEE_SPLIT, LINKS, LXR, SALE_TREASURY, SQUADS, percentOfSupply } from '@/lib/token/lxr';
import { getLuxorCopy, type Item, type Status } from '@/lib/token/copy';

const STATUS_STYLE: Record<Status, string> = {
    active: 'bg-green-50 text-green-700 border-green-100',
    launch: 'bg-blue-50 text-blue-700 border-blue-100',
    planned: 'bg-zinc-50 text-zinc-600 border-zinc-200',
    development: 'bg-amber-50 text-amber-700 border-amber-100',
    pending: 'bg-zinc-50 text-zinc-600 border-zinc-200',
};

function StatusBadge({ status, label }: { status: Status; label: string }) {
    return (
        <span className={`shrink-0 px-2.5 py-0.5 rounded-full border text-[10px] font-semibold uppercase tracking-widest ${STATUS_STYLE[status]}`}>
            {label}
        </span>
    );
}

function Card({ id, icon, title, subtitle, children, className = '' }: {
    id?: string; icon: React.ReactNode; title: string; subtitle?: string; children: React.ReactNode; className?: string;
}) {
    return (
        <section id={id} className={`scroll-mt-28 p-8 md:p-10 rounded-[32px] md:rounded-[40px] bg-white border border-[#F0F0F0] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.04)] ${className}`}>
            <div className="p-3 w-fit rounded-2xl bg-blue-50 text-blue-600 mb-6">{icon}</div>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#111111] mb-3">{title}</h2>
            {subtitle && <p className="text-[#777777] leading-relaxed mb-8 max-w-3xl">{subtitle}</p>}
            {children}
        </section>
    );
}

function ItemList({ items, statusLabels }: { items: Item[]; statusLabels: Record<Status, string> }) {
    return (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((item) => (
                <li key={item.title} className="p-6 rounded-3xl bg-[#FAFAFA] border border-transparent hover:border-blue-100 transition-colors">
                    <div className="flex items-start justify-between gap-3 mb-2">
                        <h3 className="font-semibold text-[#111111]">{item.title}</h3>
                        {item.status && <StatusBadge status={item.status} label={statusLabels[item.status]} />}
                    </div>
                    <p className="text-sm text-[#777777] leading-relaxed">{item.desc}</p>
                </li>
            ))}
        </ul>
    );
}

function AddressRow({ label, address, copyLabel, copiedLabel }: { label: string; address: string; copyLabel: string; copiedLabel: string }) {
    const [copied, setCopied] = useState(false);
    const copy = () => {
        navigator.clipboard?.writeText(address).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        }).catch(() => {});
    };
    return (
        <div className="py-4 border-b border-[#F3F3F3] last:border-0">
            <div className="text-xs text-[#999999] mb-1.5">{label}</div>
            <div className="flex items-center gap-2">
                <a href={LINKS.solscanAccount(address)} target="_blank" rel="noopener noreferrer" className="font-mono text-xs md:text-sm text-[#111111] break-all hover:text-blue-600 flex-1">
                    {address}
                </a>
                <button type="button" onClick={copy} aria-label={copyLabel} className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#EEEEEE] text-[11px] text-[#666666] hover:text-blue-600 hover:border-blue-200">
                    <Copy size={12} /> {copied ? copiedLabel : copyLabel}
                </button>
            </div>
        </div>
    );
}

export default function LuxorPage() {
    const locale = useLocale();
    const c = getLuxorCopy(locale);
    const numberLocale = locale === 'es' ? 'es-ES' : 'en-US';
    const [mintCopied, setMintCopied] = useState(false);

    const nowIso = new Date().toISOString();
    const nextEmission = EMISSION.instantsUtc.find((d) => d >= nowIso) ?? EMISSION.instantsUtc[EMISSION.instantsUtc.length - 1];
    const nextEmissionText = new Date(nextEmission).toLocaleString(numberLocale, {
        year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: EMISSION.timeZone,
    });

    const copyMint = () => {
        navigator.clipboard?.writeText(LXR.mint).then(() => {
            setMintCopied(true);
            setTimeout(() => setMintCopied(false), 1800);
        }).catch(() => {});
    };

    const toolHref = (title: string) => c.tools.items.find((tool) => tool.title === title)?.href;
    const verifyLinks = [LINKS.solscanToken, LINKS.solscanAccount(SQUADS.multisig), LINKS.rugcheck, LINKS.streamflow];

    return (
        <div className="min-h-screen bg-[#FDFDFD] text-[#1A1A1A] font-sans overflow-x-hidden selection:bg-blue-500/10">
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-500/[0.03] blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/[0.03] blur-[120px] rounded-full" />
            </div>

            <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 pt-36 pb-32">
                {/* Header */}
                <header className="mb-16 max-w-4xl">
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 border border-green-100 text-green-700 text-[10px] font-semibold uppercase tracking-widest mb-8">
                        <Activity size={12} /> {c.eyebrow}
                    </motion.div>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8 }}
                        className="text-5xl md:text-7xl font-medium tracking-tight mb-6 text-[#111111]">
                        {c.title} <span className="text-[#A0A0A0]">$LXR</span>
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-lg md:text-xl text-[#666666] leading-relaxed max-w-3xl">
                        {c.subtitle}
                    </motion.p>

                    <div className="mt-10 p-5 rounded-3xl bg-white border border-[#F0F0F0] shadow-sm">
                        <div className="text-[10px] uppercase font-semibold text-[#AAAAAA] tracking-widest mb-2">{c.mintLabel}</div>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                            <span className="font-mono text-sm md:text-base text-[#111111] break-all flex-1 select-all">{LXR.mint}</span>
                            <div className="flex gap-2">
                                <button type="button" onClick={copyMint} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111111] text-white text-xs font-semibold hover:bg-blue-600">
                                    <Copy size={13} /> {mintCopied ? c.copied : c.copy}
                                </button>
                                <a href={LINKS.solscanToken} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E5E5E5] text-xs font-semibold text-[#333333] hover:border-blue-300 hover:text-blue-600">
                                    {c.viewSolscan} <ExternalLink size={13} />
                                </a>
                            </div>
                        </div>
                    </div>
                    <RiskNotice tone="light" align="left" className="mt-6" />
                </header>

                <div className="space-y-8 md:space-y-10">
                    {/* Facts + distribution */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10">
                        <Card icon={<Info size={24} />} title={c.facts.title} className="lg:col-span-5">
                            <dl className="text-sm">
                                {c.facts.rows.map(([k, v]) => (
                                    <div key={k} className="flex justify-between gap-6 py-3 border-b border-[#F5F5F5] last:border-0">
                                        <dt className="text-[#999999]">{k}</dt>
                                        <dd className="font-medium text-right text-[#111111]">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                        </Card>

                        <Card id="distribution" icon={<PieChart size={24} />} title={c.distribution.title} subtitle={c.distribution.subtitle} className="lg:col-span-7">
                            <div className="flex w-full h-3 rounded-full overflow-hidden mb-8" aria-hidden="true">
                                {DISTRIBUTION.map((v) => (
                                    <div key={v.id} className={v.color} style={{ width: `${percentOfSupply(v.amount)}%` }} />
                                ))}
                            </div>
                            <ul className="space-y-3">
                                {DISTRIBUTION.map((v) => (
                                    <li key={v.id} className="flex items-center gap-4 p-4 rounded-2xl bg-[#FAFAFA]">
                                        <span className={`w-1.5 h-10 rounded-full ${v.color}`} />
                                        <div className="flex-1 min-w-0">
                                            <div className="font-semibold text-[#111111]">{c.distribution.vaults[v.id].label}</div>
                                            <div className="text-xs text-[#888888]">{c.distribution.vaults[v.id].desc}</div>
                                            <a href={LINKS.solscanAccount(v.address)} target="_blank" rel="noopener noreferrer" className="block font-mono text-[10px] text-[#AAAAAA] hover:text-blue-600 truncate mt-1">
                                                {c.distribution.vault} #{v.vault} · {v.address}
                                            </a>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-2xl font-semibold tracking-tight text-[#111111]">{percentOfSupply(v.amount)}%</div>
                                            <div className="text-[11px] font-mono text-[#AAAAAA]">{v.amount.toLocaleString(numberLocale)}</div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    </div>

                    {/* Authorities */}
                    <Card id="authorities" icon={<KeyRound size={24} />} title={c.authorities.title} subtitle={c.authorities.subtitle}>
                        <div className="overflow-x-auto -mx-2">
                            <table className="w-full text-sm min-w-[520px] mx-2">
                                <tbody>
                                    {c.authorities.rows.map((row) => (
                                        <tr key={row.power} className="border-b border-[#F5F5F5] last:border-0">
                                            <td className="py-3 pr-4 text-[#444444]">{row.power}</td>
                                            <td className="py-3 pr-4 font-semibold text-[#111111] whitespace-nowrap">{row.holder}</td>
                                            <td className="py-3 font-mono text-[11px] text-[#999999] break-all">
                                                {row.address && <a href={LINKS.solscanAccount(row.address)} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">{row.address}</a>}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-6 p-4 rounded-2xl bg-[#F8F9FF] border border-blue-50 text-xs text-[#5566AA] leading-relaxed">{c.authorities.note}</p>
                    </Card>

                    {/* Fee + emission */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
                        <Card id="fee" icon={<RefreshCcw size={24} />} title={c.fee.title} subtitle={c.fee.subtitle}>
                            <ul className="space-y-4">
                                {c.fee.points.map((p) => (
                                    <li key={p} className="flex gap-3 text-sm text-[#555555] leading-relaxed break-words">
                                        <CheckCircle2 size={16} className="text-blue-500 shrink-0 mt-0.5" /> <span className="min-w-0">{p}</span>
                                    </li>
                                ))}
                            </ul>
                            <h3 className="mt-8 mb-4 text-[10px] uppercase font-semibold text-[#AAAAAA] tracking-widest">{c.fee.splitTitle}</h3>
                            <ul className="space-y-3">
                                {FEE_SPLIT.map((share) => (
                                    <li key={share.id} className="flex items-center gap-4 p-4 rounded-2xl bg-[#FAFAFA]">
                                        <span className={`text-3xl font-semibold tracking-tight w-16 ${share.color}`}>{share.percent}%</span>
                                        <div className="min-w-0">
                                            <div className="font-semibold text-sm text-[#111111]">{c.fee.shares[share.id].label}</div>
                                            <div className="text-xs text-[#888888]">{c.fee.shares[share.id].desc}</div>
                                            <a href={LINKS.solscanAccount(share.address)} target="_blank" rel="noopener noreferrer" className="block font-mono text-[10px] text-[#AAAAAA] hover:text-blue-600 truncate mt-1">{share.address}</a>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-4 text-xs text-[#888888] leading-relaxed">{c.fee.splitNote}</p>
                        </Card>
                        <Card id="emission" icon={<Clock size={24} />} title={c.emission.title} subtitle={c.emission.subtitle}>
                            <div className="mb-6 p-5 rounded-2xl bg-[#FAFAFA]">
                                <div className="text-[10px] uppercase font-semibold text-[#AAAAAA] tracking-widest mb-1">{c.emission.nextLabel}</div>
                                <div className="text-xl font-semibold text-[#111111]">{nextEmissionText} (Salt Lake City, MST)</div>
                                <div className="text-sm text-[#888888]">+{EMISSION.amount.toLocaleString(numberLocale)} LXR</div>
                            </div>
                            <ul className="space-y-4">
                                {c.emission.points.map((p) => (
                                    <li key={p} className="flex gap-3 text-sm text-[#555555] leading-relaxed break-words">
                                        <CheckCircle2 size={16} className="text-blue-500 shrink-0 mt-0.5" /> <span className="min-w-0">{p}</span>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    </div>

                    {/* Launch security (Meteora) */}
                    <Card id="launch-security" icon={<ShieldCheck size={24} />} title={c.launch.title} subtitle={c.launch.subtitle}>
                        <ItemList items={c.launch.items} statusLabels={c.status} />
                        <p className="mt-6 p-4 rounded-2xl bg-amber-50 border border-amber-100 text-xs text-amber-800 leading-relaxed">{c.launch.note}</p>
                    </Card>

                    {/* Vesting (Streamflow) */}
                    <Card id="vesting" icon={<Lock size={24} />} title={c.vesting.title} subtitle={c.vesting.subtitle}>
                        <ItemList items={c.vesting.items} statusLabels={c.status} />
                    </Card>

                    {/* What LXR cannot do + verify */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
                        <Card icon={<ShieldOff size={24} />} title={c.notEnabled.title} subtitle={c.notEnabled.subtitle}>
                            <ul className="space-y-3">
                                {c.notEnabled.items.map((item) => (
                                    <li key={item.title} className="flex gap-3 text-sm">
                                        <CheckCircle2 size={16} className="text-green-600 shrink-0 mt-0.5" />
                                        <span><strong className="font-semibold text-[#111111]">{item.title}.</strong> <span className="text-[#666666]">{item.desc}</span></span>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                        <Card icon={<Search size={24} />} title={c.verify.title} subtitle={c.verify.subtitle}>
                            <ul className="space-y-3">
                                {c.verify.items.map((item, i) => (
                                    <li key={item.title}>
                                        <a href={verifyLinks[i]} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 p-4 rounded-2xl bg-[#FAFAFA] hover:bg-blue-50 transition-colors">
                                            <ExternalLink size={15} className="text-blue-500 shrink-0 mt-0.5" />
                                            <span className="text-sm"><strong className="font-semibold text-[#111111]">{item.title}</strong><span className="block text-[#777777]">{item.desc}</span></span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    </div>

                    {/* Platforms */}
                    <Card id="platforms" icon={<Wrench size={24} />} title={c.tools.title} subtitle={c.tools.subtitle}>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {c.tools.items.map((tool) => (
                                <li key={tool.title}>
                                    <a href={toolHref(tool.title)} target="_blank" rel="noopener noreferrer" className="block h-full p-5 rounded-3xl bg-[#FAFAFA] border border-transparent hover:border-blue-100 hover:bg-white transition-all">
                                        <div className="flex items-start justify-between gap-2 mb-2">
                                            <span className="font-semibold text-[#111111]">{tool.title}</span>
                                            {tool.status && <StatusBadge status={tool.status} label={c.status[tool.status]} />}
                                        </div>
                                        <p className="text-xs text-[#777777] leading-relaxed">{tool.desc}</p>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </Card>

                    {/* Utility */}
                    <Card id="utility" icon={<BarChart3 size={24} />} title={c.utility.title} subtitle={c.utility.subtitle}>
                        <ItemList items={c.utility.items} statusLabels={c.status} />
                    </Card>

                    {/* Official addresses */}
                    <Card id="addresses" icon={<Zap size={24} />} title={c.addresses.title} subtitle={c.addresses.subtitle}>
                        <AddressRow label={c.mintLabel} address={LXR.mint} copyLabel={c.copy} copiedLabel={c.copied} />
                        <AddressRow label={c.addresses.multisig} address={SQUADS.multisig} copyLabel={c.copy} copiedLabel={c.copied} />
                        <AddressRow label={c.addresses.vault0} address={SQUADS.vault0} copyLabel={c.copy} copiedLabel={c.copied} />
                        <AddressRow label={c.addresses.feeVault} address={SQUADS.feeVault} copyLabel={c.copy} copiedLabel={c.copied} />
                        <AddressRow label={c.addresses.emissionVault} address={SQUADS.emissionVault} copyLabel={c.copy} copiedLabel={c.copied} />
                        {FEE_SPLIT.map((share) => (
                            <AddressRow key={share.id} label={`${share.percent}% · ${c.fee.shares[share.id].label}`} address={share.address} copyLabel={c.copy} copiedLabel={c.copied} />
                        ))}
                        <AddressRow label={c.addresses.treasury} address={SALE_TREASURY} copyLabel={c.copy} copiedLabel={c.copied} />
                        <p className="mt-6 p-4 rounded-2xl bg-red-50 border border-red-100 text-xs text-red-800 leading-relaxed">{c.addresses.scam}</p>
                    </Card>
                </div>
            </main>
        </div>
    );
}
