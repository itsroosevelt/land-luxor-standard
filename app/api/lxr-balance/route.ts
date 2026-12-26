import { NextResponse } from 'next/server';
import { PublicKey } from '@solana/web3.js';
import { LXR } from '@/lib/token/lxr';

// Read on the server: the public Solana RPC answers 403 to requests coming from a browser.
const RPC_URL = process.env.SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com';

export async function GET(request: Request) {
    let owner: string;
    try {
        owner = new PublicKey(new URL(request.url).searchParams.get('owner') ?? '').toBase58();
    } catch {
        return NextResponse.json({ error: 'invalid address' }, { status: 400 });
    }

    try {
        const res = await fetch(RPC_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'getTokenAccountsByOwner', params: [owner, { mint: LXR.mint }, { encoding: 'jsonParsed' }] }),
            cache: 'no-store',
        });
        const json = await res.json();
        if (!res.ok || !json.result) throw new Error(json.error?.message ?? `RPC ${res.status}`);
        const balance = json.result.value.reduce(
            (sum: number, a: any) => sum + Number(a.account.data.parsed.info.tokenAmount.uiAmountString),
            0,
        );
        return NextResponse.json({ balance });
    } catch (error) {
        console.error('LXR balance:', error);
        return NextResponse.json({ error: 'unavailable' }, { status: 502 });
    }
}
