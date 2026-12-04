/**
 * Single source of truth for Luxor Standard (LXR) on-chain facts.
 *
 * Source: economy-triple-token/luxor-standard (INFORME_TECNICO_LXR.md v1.2,
 * LANZAMIENTO_MAINNET.md, config/mainnet.json). Token created on Solana
 * mainnet on 2026-12-03 and verified on-chain. Any page that shows a token
 * number or address must read it from here.
 */

export const LXR = {
    name: 'Luxor Standard',
    symbol: 'LXR',
    network: 'Solana mainnet-beta',
    standard: 'Token-2022',
    tokenProgram: 'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb',
    mint: 'LXRSE83i1qPHw84vxhnsdF99Mkrgm4hEUi5up4GGGdM',
    decimals: 9,
    initialSupply: 2_025_000_000,
    createdAt: '2026-12-03',
    createTx: '27CFsdhrsQgdn9d6iR2oatXBWuDmBGWhkM6QQfoUtH3k1AjGVXWr6T9XgwPXpeMCh3izbA7gXcQ4PEgzsDtgJApa',
    metadataUri: 'https://arweave.net/pRSM0VJuSEqkfjMq9hRVBHDWM_39_X1Ek3oLXZX_Ex4',
    transferFeeBps: 100,
    transferFeeMaxCommitmentBps: 200,
    freezeAuthority: null,
    ownProgram: false,
} as const;

export const SQUADS = {
    multisig: 'DEAhLQAFp39AvE5eiU47CRfPCnbjW9AW9Yjov5qDDXtC',
    threshold: 4,
    members: 6,
    vault0: 'HQ8eEKM88MWZ45sKaXoD3jf3fHUYQqYCgYeogRrejRe',
    feeVault: 'DdWG5ooDR84VfkM7nK5yTx9FnWNMQWk7NzTsTYQzBZmU',
    emissionVault: 'HVYWdBnuxjLqZRnixg3CrkFcZhXpoQxoDtRKydqra2Bx',
} as const;

export const EMISSION = {
    amount: 50_625_000,
    everyYears: 5,
    firstYear: 2030,
    // January 1 at 11:59 PM in Salt Lake City (MST, UTC-7) = January 2 at 06:59 UTC.
    // Executed by the Squads multisig (vault #0 holds the mint authority).
    instantsUtc: ['2030-01-02T06:59:00Z', '2035-01-02T06:59:00Z', '2040-01-02T06:59:00Z'],
    timeZone: 'America/Denver',
} as const;

export type VaultId = 'reserve' | 'holding' | 'foundation' | 'operations' | 'founder' | 'liquidity' | 'airdrops' | 'founder_ops';

export const DISTRIBUTION: { id: VaultId; vault: number; address: string; amount: number; color: string }[] = [
    { id: 'reserve', vault: 29, address: 'CZN6WP6rpDQ2NdURc9txtTJJh2uYBa3E6K4iZTWqbegt', amount: 810_000_000, color: 'bg-blue-600' },
    { id: 'holding', vault: 2, address: 'BQEPJzJNpaUhxZiZYuqJG64oHaJykLoxMQGBfERVJCqc', amount: 405_000_000, color: 'bg-purple-600' },
    { id: 'foundation', vault: 1, address: 'FR6mPMN9NegBYkMGsZymuNEXxYQjesQDNsetVTFRh5JG', amount: 202_500_000, color: 'bg-indigo-600' },
    { id: 'operations', vault: 4, address: 'HcYv3HVXi3Qd3B494QUhf7odX6JvABZwao1r7kMLDHXf', amount: 202_500_000, color: 'bg-pink-600' },
    { id: 'founder', vault: 5, address: '8YtDVK2qC7V8nM1GFqXnic4sANA5FoYBj5dtLePs3zpi', amount: 182_250_000, color: 'bg-yellow-600' },
    { id: 'liquidity', vault: 23, address: 'FEARFtN9VueEFVDCahtoWGu1A8Xdsmr2et3iWqAVo6hg', amount: 101_250_000, color: 'bg-green-600' },
    { id: 'airdrops', vault: 3, address: 'CziGTVvL8ZSph4xYsxoox52x1aDEX4UxT7HC2Y2TZCVs', amount: 101_250_000, color: 'bg-sky-400' },
    { id: 'founder_ops', vault: 6, address: 'AcurPgkabibbSNPXCtaVZQZcQcAGptkoMzLBbdMzq76d', amount: 20_250_000, color: 'bg-orange-600' },
];

/**
 * Distribution of collected transfer fees. Vault #7 collects 100% of the 1% fee;
 * the multisig then splits it 30/30/40 to these addresses (manual proposal, published).
 */
export type FeeShareId = 'usdx_reserve' | 'excelsior_vault' | 'founder';
export const FEE_SPLIT: { id: FeeShareId; percent: number; address: string; color: string }[] = [
    { id: 'usdx_reserve', percent: 30, address: 'F9k4xRUrNvb6qrhY2c72ytNuqokVQZUh1VXLNi5XzsAz', color: 'text-green-600' },
    { id: 'excelsior_vault', percent: 30, address: '7rMZcFmPXoDYqVeWd4v9tRmC99R88EToS7U6aDADzYv8', color: 'text-blue-600' },
    { id: 'founder', percent: 40, address: 'ANXx5N1ZbA4FM9WbZsD9m3Cda11SMmxg8zkN85ZvqCbY', color: 'text-orange-600' },
];

/** Private sale treasury (Squads vault #23). */
export const SALE_TREASURY = 'FEARFtN9VueEFVDCahtoWGu1A8Xdsmr2et3iWqAVo6hg';

export const LINKS = {
    solscanToken: `https://solscan.io/token/${LXR.mint}`,
    solscanAccount: (address: string) => `https://solscan.io/account/${address}`,
    solscanTx: (sig: string) => `https://solscan.io/tx/${sig}`,
    squads: 'https://squads.so',
    meteora: 'https://www.meteora.ag',
    streamflow: 'https://app.streamflow.finance',
    jupiterSwap: `https://jup.ag/swap/USDC-${LXR.mint}`,
    rugcheck: `https://rugcheck.xyz/tokens/${LXR.mint}`,
    dexscreener: `https://dexscreener.com/solana/${LXR.mint}`,
    orb: `https://orbmarkets.io/token/${LXR.mint}`,
    phantom: `https://phantom.app/tokens/solana/${LXR.mint}`,
} as const;

export const percentOfSupply = (amount: number) => (amount / LXR.initialSupply) * 100;

/**
 * Community airdrop, run on Streamflow (no server keys on this website).
 * When the campaign is created on Streamflow and funded by the multisig from vault #3:
 *   1. set status to 'open' and paste the Streamflow claim URL in claimUrl,
 *   2. fill amountTotal, perWallet (if fixed), opensAt and closesAt (ISO dates, UTC).
 * Set status to 'closed' when it ends.
 */
export const AIRDROP: {
    status: 'upcoming' | 'open' | 'closed';
    claimUrl: string | null;
    amountTotal: number | null;
    perWallet: number | null;
    opensAt: string | null;
    closesAt: string | null;
    fundingVault: string;
} = {
    status: 'upcoming',
    claimUrl: null,
    amountTotal: null,
    perWallet: null,
    opensAt: null,
    closesAt: null,
    fundingVault: 'CziGTVvL8ZSph4xYsxoox52x1aDEX4UxT7HC2Y2TZCVs',
};
