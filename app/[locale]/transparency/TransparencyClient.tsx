'use client';

import { useCallback, useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { ExternalLink, RefreshCcw } from 'lucide-react';
import { RiskNotice } from '@/components/legal/RiskNotice';
import { DISTRIBUTION, FEE_SPLIT, LINKS, LXR, SQUADS } from '@/lib/token/lxr';
import { getLuxorCopy } from '@/lib/token/copy';

type Holding = { key: string; owner: string; tokenAccount: string | null; amount: number };
type Activity = { signature: string; blockTime: number | null; err: boolean };
type Data = {
    updatedAt: string; supply: number; stale?: boolean; error?: string;
    holdings: Holding[];
    feeActivity: { key: string; owner: string; tokenAccount: string | null; recent: Activity[] }[];
};

const REFRESH_MS = 60_000;

const T = {
    en: {
        title: 'Live transparency', subtitle: 'Data read directly from the Solana blockchain and refreshed every minute. Nothing here is typed by hand.',
        updated: 'Updated', refresh: 'Refresh', loading: 'Reading the blockchain…', error: 'The blockchain could not be read right now. Try again in a minute.',
        stale: 'Showing the last available data.',
        supply: 'Current supply', initial: 'Initial supply', emitted: 'Emitted since creation',
        vaults: 'Multisig vaults', vaultsSub: 'Balances of the initial distribution vaults (Squads, 4 of 6).', initialLabel: 'Initial',
        fees: 'Transfer fees', feesSub: 'Vault #7 collects 100% of the 1% fee; the multisig then splits it 30/30/40. Each row shows the current balance and the latest movements.',
        collector: 'Fee collector (vault #7)', noAccount: 'No LXR account yet (it is created with the first transfer)', latest: 'Latest movements', none: 'No movements yet',
        other: 'Other vaults', emission: 'New Generation emission (vault #30)', vault0: 'Treasury (vault #0)',
        note: 'Fees withheld inside user accounts and not yet collected are not included until vault #7 collects them.',
    },
    es: {
        title: 'Transparencia en vivo', subtitle: 'Datos leídos directamente de la blockchain de Solana y actualizados cada minuto. Nada de esto se escribe a mano.',
        updated: 'Actualizado', refresh: 'Actualizar', loading: 'Leyendo la blockchain…', error: 'No se pudo leer la blockchain en este momento. Vuelve a intentarlo en un minuto.',
        stale: 'Mostrando los últimos datos disponibles.',
        supply: 'Supply actual', initial: 'Supply inicial', emitted: 'Emitido desde la creación',
        vaults: 'Vaults del multisig', vaultsSub: 'Saldos de los vaults del reparto inicial (Squads, 4 de 6).', initialLabel: 'Inicial',
        fees: 'Comisiones de transferencia', feesSub: 'El vault #7 cobra el 100% de la comisión del 1%; luego el multisig la reparte 30/30/40. Cada fila muestra el saldo actual y los últimos movimientos.',
        collector: 'Cobro de comisiones (vault #7)', noAccount: 'Aún sin cuenta de LXR (se crea con la primera transferencia)', latest: 'Últimos movimientos', none: 'Sin movimientos todavía',
        other: 'Otros vaults', emission: 'Emisión Nueva Generación (vault #30)', vault0: 'Tesorería (vault #0)',
        note: 'Las comisiones retenidas dentro de las cuentas de los usuarios y todavía no cobradas no se incluyen hasta que el vault #7 las cobra.',
    },
};

export default function TransparencyClient() {
    const locale = useLocale();
    const t = T[locale === 'es' ? 'es' : 'en'];
    const copy = getLuxorCopy(locale);
    const loc = locale === 'es' ? 'es-ES' : 'en-US';
    const nf = (n: number) => n.toLocaleString(loc, { maximumFractionDigits: 2 });
    const [data, setData] = useState<Data | null>(null);
    const [failed, setFailed] = useState(false);
    const [loading, setLoading] = useState(false);

    const load = useCallback(async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/transparency', { cache: 'no-store' });
            const json = (await res.json()) as Data;
            if (!res.ok || json.error) throw new Error(json.error);
            setData(json);
            setFailed(false);
        } catch {
            setFailed(true);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        load();
        const id = setInterval(load, REFRESH_MS);
        return () => clearInterval(id);
    }, [load]);

    const h = (key: string) => data?.holdings.find((x) => x.key === key);
    const when = (ts: number | null) => (ts ? new Date(ts * 1000).toLocaleString(loc) : '—');
    const feeRows = [
        { key: 'fee_collector', label: t.collector, address: SQUADS.feeVault },
        ...FEE_SPLIT.map((f) => ({ key: `fee_${f.id}`, label: `${f.percent}% · ${copy.fee.shares[f.id].label}`, address: f.address })),
    ];

    return (
        <main className="min-h-screen bg-black text-white font-sans px-4 sm:px-6 pt-32 pb-24">
            <div className="max-w-5xl mx-auto">
                <header className="mb-12">
                    <h1 className="text-4xl md:text-6xl font-medium tracking-tight mb-4">{t.title}</h1>
                    <p className="text-white/60 text-lg font-light max-w-3xl">{t.subtitle}</p>
                    <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-white/45">
                        <span className="inline-flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full ${failed ? 'bg-red-400' : 'bg-green-400 animate-pulse'}`} />
                            {data ? `${t.updated}: ${new Date(data.updatedAt).toLocaleTimeString(loc)}` : t.loading}
                        </span>
                        <button type="button" onClick={load} disabled={loading} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 hover:border-white/40 disabled:opacity-50">
                            <RefreshCcw size={12} className={loading ? 'animate-spin' : ''} /> {t.refresh}
                        </button>
                        {data?.stale && <span className="text-amber-300">{t.stale}</span>}
                    </div>
                    {failed && !data && <p className="mt-6 text-red-300 text-sm">{t.error}</p>}
                    <RiskNotice align="left" className="mt-6" />
                </header>

                {data && (
                    <div className="space-y-8">
                        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {[
                                [t.supply, nf(data.supply)],
                                [t.initial, nf(LXR.initialSupply)],
                                [t.emitted, nf(Math.max(0, data.supply - LXR.initialSupply))],
                            ].map(([label, value]) => (
                                <div key={label} className="p-6 rounded-3xl bg-white/[0.03] border border-white/10">
                                    <div className="text-[10px] uppercase tracking-widest text-white/40 mb-2">{label}</div>
                                    <div className="text-2xl md:text-3xl font-medium tabular-nums">{value} <span className="text-white/30 text-base">LXR</span></div>
                                </div>
                            ))}
                        </section>

                        <section className="p-6 md:p-8 rounded-3xl bg-white/[0.03] border border-white/10">
                            <h2 className="text-2xl font-medium mb-2">{t.vaults}</h2>
                            <p className="text-white/50 text-sm mb-6">{t.vaultsSub}</p>
                            <ul className="divide-y divide-white/5">
                                {DISTRIBUTION.map((v) => (
                                    <li key={v.id} className="py-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                                        <div className="flex-1 min-w-0">
                                            <div className="font-medium">{copy.distribution.vaults[v.id].label} <span className="text-white/35 text-xs">· #{v.vault}</span></div>
                                            <a href={LINKS.solscanAccount(v.address)} target="_blank" rel="noopener noreferrer" className="font-mono text-[11px] text-white/35 hover:text-blue-300 break-all">{v.address}</a>
                                        </div>
                                        <div className="sm:text-right tabular-nums">
                                            <div className="text-lg">{nf(h(v.id)?.amount ?? 0)} LXR</div>
                                            <div className="text-[11px] text-white/35">{t.initialLabel}: {nf(v.amount)}</div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section className="p-6 md:p-8 rounded-3xl bg-white/[0.03] border border-white/10">
                            <h2 className="text-2xl font-medium mb-2">{t.fees}</h2>
                            <p className="text-white/50 text-sm mb-6">{t.feesSub}</p>
                            <ul className="space-y-4">
                                {feeRows.map((r) => {
                                    const bal = h(r.key);
                                    const act = data.feeActivity.find((a) => a.key === r.key);
                                    return (
                                        <li key={r.key} className="p-5 rounded-2xl bg-black/40 border border-white/5">
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                                                <div className="min-w-0">
                                                    <div className="font-medium">{r.label}</div>
                                                    <a href={LINKS.solscanAccount(r.address)} target="_blank" rel="noopener noreferrer" className="font-mono text-[11px] text-white/35 hover:text-blue-300 break-all">{r.address}</a>
                                                </div>
                                                <div className="text-lg tabular-nums">{nf(bal?.amount ?? 0)} LXR</div>
                                            </div>
                                            {!bal?.tokenAccount ? (
                                                <p className="text-xs text-white/35">{t.noAccount}</p>
                                            ) : (
                                                <div>
                                                    <div className="text-[10px] uppercase tracking-widest text-white/35 mb-2">{t.latest}</div>
                                                    {act && act.recent.length > 0 ? (
                                                        <ul className="space-y-1">
                                                            {act.recent.map((s) => (
                                                                <li key={s.signature} className="flex items-center gap-2 text-[11px] min-w-0">
                                                                    <a href={LINKS.solscanTx(s.signature)} target="_blank" rel="noopener noreferrer" className="font-mono text-blue-300 hover:text-blue-200 truncate">{s.signature.slice(0, 20)}…</a>
                                                                    <span className="text-white/35 shrink-0">{when(s.blockTime)}</span>
                                                                    <ExternalLink size={10} className="text-white/25 shrink-0" />
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    ) : <p className="text-xs text-white/35">{t.none}</p>}
                                                </div>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                            <p className="mt-6 text-xs text-white/40">{t.note}</p>
                        </section>

                        <section className="p-6 md:p-8 rounded-3xl bg-white/[0.03] border border-white/10">
                            <h2 className="text-2xl font-medium mb-6">{t.other}</h2>
                            {[
                                { key: 'emission', label: t.emission, address: SQUADS.emissionVault },
                                { key: 'vault0', label: t.vault0, address: SQUADS.vault0 },
                            ].map((r) => (
                                <div key={r.key} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 last:border-0">
                                    <div className="min-w-0">
                                        <div className="font-medium">{r.label}</div>
                                        <a href={LINKS.solscanAccount(r.address)} target="_blank" rel="noopener noreferrer" className="font-mono text-[11px] text-white/35 hover:text-blue-300 break-all">{r.address}</a>
                                    </div>
                                    <div className="tabular-nums">{nf(h(r.key)?.amount ?? 0)} LXR</div>
                                </div>
                            ))}
                        </section>
                    </div>
                )}
            </div>
        </main>
    );
}
