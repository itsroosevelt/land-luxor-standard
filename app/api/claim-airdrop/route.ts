import { NextResponse } from 'next/server';

/**
 * Disabled on 2026-12-04. The previous implementation signed LXR transfers from a
 * server hot wallet without ever recording claims (unlimited claims per wallet),
 * used the legacy token program instead of Token-2022, and was shown automatically
 * to every connected wallet. Any future airdrop must be designed, reviewed and
 * announced, and run from the multisig or a vetted distribution tool.
 */
export async function POST() {
    return NextResponse.json({ error: 'The LXR airdrop is not available.' }, { status: 410 });
}
