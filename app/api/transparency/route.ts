import { NextResponse } from 'next/server';
import { PublicKey } from '@solana/web3.js';
import { DISTRIBUTION, FEE_SPLIT, LXR, SALE_TREASURY, SQUADS } from '@/lib/token/lxr';

/**
 * Live on-chain data for the /transparency page.
 * Balances are read with a single getMultipleAccounts call on the derived Token-2022
 * associated token accounts. Results are cached in memory for 60 s, so the RPC load is ~6 calls per minute
 * per server instance no matter how many people view the page.
 * Set SOLANA_RPC_URL (for example a free Helius or QuickNode endpoint) for reliability.
 */

const RPC_URL = process.env.SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com';
const TTL_MS = 60_000;

type Holding = { key: string; owner: string; tokenAccount: string | null; amount: number };
type Activity = { signature: string; blockTime: number | null; err: boolean };
export type TransparencyData = {
    updatedAt: string;
    supply: number;
    holdings: Holding[];
    feeActivity: { key: string; owner: string; tokenAccount: string | null; recent: Activity[] }[];
};

let cache: { at: number; data: TransparencyData } | null = null;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function rpc<T>(method: string, params: unknown[], attempt = 0): Promise<T> {
    const res = await fetch(RPC_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
        cache: 'no-store',
    });
    if (res.status === 429 && attempt < 3) {
        await sleep(800 * (attempt + 1));
        return rpc<T>(method, params, attempt + 1);
    }
    if (!res.ok) throw new Error(`RPC ${method} HTTP ${res.status}`);
    const json = await res.json();
    if (json.error) throw new Error(`RPC ${method}: ${json.error.message}`);
    return json.result as T;
}

const ATA_PROGRAM = new PublicKey('ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL');
const TOKEN_2022 = new PublicKey(LXR.tokenProgram);
const MINT = new PublicKey(LXR.mint);

function ata(owner: string): string {
    return PublicKey.findProgramAddressSync([new PublicKey(owner).toBuffer(), TOKEN_2022.toBuffer(), MINT.toBuffer()], ATA_PROGRAM)[0].toBase58();
}

type ParsedAccount = { data: { parsed?: { info?: { tokenAmount?: { uiAmount: number | null } } } } } | null;

async function recent(tokenAccount: string | null): Promise<Activity[]> {
    if (!tokenAccount) return [];
    const r = await rpc<{ signature: string; blockTime: number | null; err: unknown }[]>('getSignaturesForAddress', [tokenAccount, { limit: 5 }]);
    return r.map((s) => ({ signature: s.signature, blockTime: s.blockTime, err: s.err !== null }));
}

async function load(): Promise<TransparencyData> {
    const owners: [string, string][] = [
        ...DISTRIBUTION.map((v) => [v.id, v.address] as [string, string]),
        ['fee_collector', SQUADS.feeVault],
        ...FEE_SPLIT.map((f) => [`fee_${f.id}`, f.address] as [string, string]),
        ['emission', SQUADS.emissionVault],
        ['vault0', SQUADS.vault0],
    ];
    const atas = owners.map(([, owner]) => ata(owner));
    const supply = (await rpc<{ value: { uiAmount: number | null } }>('getTokenSupply', [LXR.mint, { commitment: 'confirmed' }])).value.uiAmount ?? 0;
    const accounts = (await rpc<{ value: ParsedAccount[] }>('getMultipleAccounts', [atas, { encoding: 'jsonParsed', commitment: 'confirmed' }])).value;

    const holdings: Holding[] = owners.map(([key, owner], i) => {
        const acc = accounts[i];
        return { key, owner, tokenAccount: acc ? atas[i] : null, amount: acc?.data.parsed?.info?.tokenAmount?.uiAmount ?? 0 };
    });

    const feeKeys = ['fee_collector', ...FEE_SPLIT.map((f) => `fee_${f.id}`)];
    const feeActivity = [];
    for (const key of feeKeys) {
        const h = holdings.find((x) => x.key === key)!;
        feeActivity.push({ key, owner: h.owner, tokenAccount: h.tokenAccount, recent: await recent(h.tokenAccount) });
    }
    return { updatedAt: new Date().toISOString(), supply, holdings, feeActivity };
}

export async function GET() {
    if (cache && Date.now() - cache.at < TTL_MS) {
        return NextResponse.json(cache.data, { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120' } });
    }
    try {
        const data = await load();
        cache = { at: Date.now(), data };
        return NextResponse.json(data, { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120' } });
    } catch (e) {
        if (cache) return NextResponse.json({ ...cache.data, stale: true });
        return NextResponse.json({ error: (e as Error).message }, { status: 502 });
    }
}

// SALE_TREASURY is vault #23 (included in DISTRIBUTION as "liquidity").
void SALE_TREASURY;
