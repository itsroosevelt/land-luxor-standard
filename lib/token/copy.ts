/**
 * Texts for the /luxor token page (en/es). Numbers and addresses come from lib/token/lxr.ts.
 * Facts follow INFORME_TECNICO_LXR.md v1.2. Meteora/Streamflow parameters marked "pending"
 * must be updated once they are tested on devnet and fixed by the team.
 */
import type { FeeShareId, VaultId } from './lxr';

export type Status = 'active' | 'launch' | 'planned' | 'development' | 'pending';
export type Item = { title: string; desc: string; status?: Status };

type Copy = {
    eyebrow: string; title: string; subtitle: string;
    mintLabel: string; copy: string; copied: string; viewSolscan: string;
    status: Record<Status, string>;
    facts: { title: string; rows: [string, string][] };
    distribution: { title: string; subtitle: string; vault: string; vaults: Record<VaultId, { label: string; desc: string }> };
    authorities: { title: string; subtitle: string; rows: { power: string; holder: string; address: string }[]; note: string };
    fee: { title: string; subtitle: string; points: string[]; splitTitle: string; splitNote: string; shares: Record<FeeShareId, { label: string; desc: string }> };
    emission: { title: string; subtitle: string; points: string[]; nextLabel: string };
    launch: { title: string; subtitle: string; items: Item[]; note: string };
    vesting: { title: string; subtitle: string; items: Item[] };
    notEnabled: { title: string; subtitle: string; items: Item[] };
    verify: { title: string; subtitle: string; items: Item[] };
    tools: { title: string; subtitle: string; items: (Item & { href?: string })[] };
    utility: { title: string; subtitle: string; items: Item[] };
    addresses: { title: string; subtitle: string; multisig: string; vault0: string; feeVault: string; emissionVault: string; treasury: string; scam: string };
};

const fmt = (n: number, locale: 'en' | 'es') => n.toLocaleString(locale === 'es' ? 'es-ES' : 'en-US');

export function getLuxorCopy(locale: string): Copy {
    const l = locale === 'es' ? 'es' : 'en';
    return l === 'es' ? es(l) : en(l);
}

const en = (l: 'en'): Copy => ({
    eyebrow: 'Live on Solana mainnet since December 3, 2026',
    title: 'Luxor Standard',
    subtitle: 'LXR is the utility token of the Luxor Intelligence ecosystem: a means of payment and access for Roosevelt super intelligence, Royalty and Sterling Pay. It is a standard Token-2022 token with no custom code, controlled by a 4-of-6 multisig.',
    mintLabel: 'Official token address (mint)', copy: 'Copy', copied: 'Copied', viewSolscan: 'View on Solscan',
    status: { active: 'Active', launch: 'At launch', planned: 'Planned', development: 'In development', pending: 'Pending' },
    facts: { title: 'Token facts', rows: [
        ['Name / ticker', 'Luxor Standard / LXR'],
        ['Network', 'Solana mainnet'],
        ['Standard', 'Token-2022 (official Solana program)'],
        ['Decimals', '9'],
        ['Initial supply', `${fmt(2_025_000_000, l)} LXR`],
        ['Transfer fee', '1% (public commitment: never above 2%)'],
        ['Freeze authority', 'None — nobody can freeze tokens'],
        ['Mint authority', 'Squads multisig, 4 of 6 signatures'],
        ['Custom on-chain program', 'None'],
    ]},
    distribution: { title: 'Initial distribution', subtitle: 'The entire supply was minted directly into vaults of the Squads multisig. Any later movement requires 4 of 6 signatures and is visible on-chain.', vault: 'Vault',
        vaults: {
            reserve: { label: 'Reserve', desc: 'Long-term stability of the ecosystem' },
            holding: { label: 'Strategic holding', desc: 'Partners, private sale allocations and growth' },
            foundation: { label: 'Luxor Foundation', desc: 'Ecosystem development and grants' },
            operations: { label: 'Operations & marketing', desc: 'Platform operation and outreach' },
            founder: { label: 'Founder', desc: 'Held in the multisig; optional public lock on Streamflow' },
            liquidity: { label: 'Launch liquidity (Meteora)', desc: 'LXR for the LXR/USDC pool; also the private sale treasury' },
            airdrops: { label: 'Airdrops / sales / liquidity', desc: 'Community distribution' },
            founder_ops: { label: 'Founder (operations)', desc: 'Operating expenses' },
        }},
    authorities: { title: 'Who controls what', subtitle: 'Every power over the token sits in the Squads multisig. The temporary deployer wallet kept no authority and was emptied.', rows: [
        { power: 'Mint new LXR', holder: 'Vault #0', address: 'HQ8eEKM88MWZ45sKaXoD3jf3fHUYQqYCgYeogRrejRe' },
        { power: 'Change the transfer fee (max 2% committed)', holder: 'Vault #0', address: 'HQ8eEKM88MWZ45sKaXoD3jf3fHUYQqYCgYeogRrejRe' },
        { power: 'Collect transfer fees', holder: 'Vault #7', address: 'DdWG5ooDR84VfkM7nK5yTx9FnWNMQWk7NzTsTYQzBZmU' },
        { power: 'Update name, logo and links', holder: 'Vault #0', address: 'HQ8eEKM88MWZ45sKaXoD3jf3fHUYQqYCgYeogRrejRe' },
        { power: 'Freeze or seize tokens', holder: 'Nobody', address: '' },
    ], note: 'Scanners such as Jupiter or RugCheck will show "mint authority active" and "transfer fee modifiable". That is expected: both powers are in the multisig and limited by the public policies on this page.' },
    fee: { title: '1% transfer fee', subtitle: 'The fee is the revenue of the ecosystem. It is applied by the official Token-2022 program, not by custom code.', points: [
        'Every transfer between accounts pays 1%: payments, wallet-to-wallet transfers, and buys or sells in pools. Minting and burning pay nothing.',
        'Example: if you send 100 LXR, the recipient receives 99 LXR and 1 LXR is withheld for the ecosystem.',
        'Vault #7 (DdWG5ooDR84VfkM7nK5yTx9FnWNMQWk7NzTsTYQzBZmU) collects 100% of the withheld fees periodically (for example monthly) through a multisig proposal.',
        'Any change of the percentage is announced in advance, needs 4 of 6 signatures and takes effect about 2 Solana epochs (4–5 days) later. It will never exceed 2%.',
    ],
    splitTitle: 'How collected fees are split',
    splitNote: 'The split is executed by the multisig (4 of 6) after each collection, and every transfer is published with its transaction. The Excelsior (XLS) and USDX modules are not active yet: their shares accumulate in these vaults until they launch. Moving fees between vaults is also a transfer and pays the 1% fee.',
    shares: {
        usdx_reserve: { label: 'Stablecoin reserve (USDX)', desc: 'Reserve for the future USDX stablecoin' },
        excelsior_vault: { label: 'Excelsior vault (XLS)', desc: 'Support for the future Excelsior (XLS) module' },
        founder: { label: 'Founder share', desc: 'Operation and development by the founding team' },
    }},
    emission: { title: '"New Generation" emission', subtitle: `${fmt(50_625_000, l)} LXR (2.5% of the initial supply) every 5 years, always the same amount, with no compounding.`, points: [
        'Date: January 1 at 11:59 PM, Salt Lake City time (MST, UTC−7), of 2030, 2035, 2040 and so on — that is January 2 at 06:59 UTC.',
        'Destination: vault #30 (HVYWdBnuxjLqZRnixg3CrkFcZhXpoQxoDtRKydqra2Bx).',
        'It is executed and controlled by the Squads multisig (4 of 6), not automatically. Each emission is announced about 30 days before and the transaction is published.',
        'No emissions outside this calendar are made.',
    ], nextLabel: 'Next emission' },
    launch: { title: 'Launch security on Meteora', subtitle: 'Instead of custom anti-bot code inside the token, LXR uses the audited, widely used protections of Meteora, the Solana liquidity protocol where the LXR/USDC pool will open.', items: [
        { title: 'DAMM v2 pool LXR/USDC', desc: `Created with ${fmt(101_250_000, l)} LXR from vault #23 plus USDC contributed by the team. Planned for the official launch (January 1–5, 2027).`, status: 'launch' },
        { title: 'Anti-sniper fee scheduler', desc: 'The pool fee starts very high at the opening (Meteora allows up to 99%) and decreases over time to the normal fee. Bots that buy in the first seconds pay most of their purchase as a fee.', status: 'launch' },
        { title: 'Dynamic fee', desc: 'Optional extra fee that rises automatically when volatility spikes, protecting the pool against manipulation.', status: 'planned' },
        { title: 'Scheduled opening', desc: 'The pool opens at a fixed, announced time, so everyone starts on equal terms.', status: 'launch' },
        { title: 'Alpha Vault (optional)', desc: 'Meteora vault where community members can deposit before trading starts and buy at the same average price, before bots can act (pro-rata or first-come mode, with optional whitelist).', status: 'planned' },
        { title: 'Liquidity lock', desc: 'The pool position (an NFT) stays in the multisig. Meteora can lock it on a schedule or permanently while it keeps earning fees; the lock will be published.', status: 'planned' },
    ], note: 'Final parameters (starting fee, duration, USDC amount, Alpha Vault, lock) will be published here before the pool opens, after testing on devnet that the 1% Token-2022 fee works correctly with the pool.' },
    vesting: { title: 'Vesting and locks on Streamflow', subtitle: 'Streamflow is the Solana platform for vesting contracts and token locks. Once a contract is created, not even the multisig can withdraw the tokens before their date.', items: [
        { title: 'Private sale participants', desc: 'Each participant receives a Streamflow contract with the plan agreed (12, 24 or 48 months, monthly unlocks). Claims start January 2, 2027 and can be followed second by second.', status: 'launch' },
        { title: 'Founder lock (optional)', desc: 'The founder allocation (vault #5) is already protected by the multisig. A public Streamflow lock can be added; if used, the link will be published here.', status: 'planned' },
        { title: 'Effect of the 1% fee', desc: 'Depositing into a contract is a transfer and pays 1%, and so does each release to the beneficiary. Amounts shown in contracts are net of this fee.', status: 'active' },
    ]},
    notEnabled: { title: 'What LXR cannot do', subtitle: 'Token-2022 extensions are chosen when the token is created and cannot be added later. LXR only enabled the transfer fee and metadata.', items: [
        { title: 'No freeze', desc: 'Nobody can freeze a wallet.' },
        { title: 'No permanent delegate', desc: 'Nobody can move or burn tokens from your wallet.' },
        { title: 'No transfer hook', desc: 'No custom code runs on each transfer.' },
        { title: 'No pause', desc: 'Transfers cannot be stopped.' },
        { title: 'No hidden balances', desc: 'No confidential transfers or display multipliers.' },
    ]},
    verify: { title: 'Verify it yourself', subtitle: 'Do not trust, verify. Everything on this page can be checked on-chain.', items: [
        { title: 'Solscan', desc: 'Supply, authorities, extensions, holders and the creation transaction.' },
        { title: 'Squads', desc: 'The multisig, its 4-of-6 threshold and every proposal.' },
        { title: 'RugCheck', desc: 'Independent risk report of the token.' },
        { title: 'Streamflow and Meteora', desc: 'Vesting contracts, pool and liquidity lock, once published.' },
    ]},
    tools: { title: 'Platforms used by LXR', subtitle: 'Established Solana platforms instead of reinventing them.', items: [
        { title: 'Squads', desc: 'Multisig custody of every vault and authority (4 of 6).', status: 'active', href: 'https://squads.so' },
        { title: 'Meteora', desc: 'LXR/USDC liquidity pool and anti-sniper protection.', status: 'launch', href: 'https://www.meteora.ag' },
        { title: 'Streamflow', desc: 'Vesting contracts and token locks.', status: 'launch', href: 'https://app.streamflow.finance' },
        { title: 'Jupiter', desc: 'Swap aggregator that routes to the pool, and token verification.', status: 'launch', href: 'https://jup.ag' },
        { title: 'Solscan / Orb', desc: 'Block explorers and holder analytics.', status: 'active', href: 'https://solscan.io' },
        { title: 'DexScreener / Birdeye', desc: 'Price charts once the pool is open.', status: 'launch', href: 'https://dexscreener.com' },
        { title: 'RugCheck', desc: 'Public risk report.', status: 'active', href: 'https://rugcheck.xyz' },
        { title: 'Arweave', desc: 'Permanent storage of the token metadata and logo.', status: 'active', href: 'https://arweave.net' },
    ]},
    utility: { title: 'What LXR is for', subtitle: 'LXR is used inside Luxor applications. Prices are set in dollars and the app calculates the LXR equivalent at payment time. Luxor pays the network gas (SOL) for its users.', items: [
        { title: 'Roosevelt super intelligence', desc: 'Pay for usage, with discounts and priority for LXR holders.', status: 'development' },
        { title: 'Royalty', desc: 'Crypto wallet and financial app of the ecosystem.', status: 'development' },
        { title: 'Sterling Pay', desc: 'Crypto payment gateway with multisig, token launcher and POS.', status: 'development' },
        { title: 'Future Luxor apps', desc: 'New applications will accept LXR as they launch.', status: 'planned' },
    ]},
    addresses: { title: 'Official addresses', subtitle: 'Always compare the full address, not only the first and last characters.', multisig: 'Squads multisig (4 of 6)', vault0: 'Vault #0 — treasury and token authorities', feeVault: 'Vault #7 — fee collection', emissionVault: 'Vault #30 — New Generation emission', treasury: 'Private sale treasury (vault #23)', scam: 'There is no other official LXR token. Luxor will never ask you for funds, seed phrases or private keys by direct message.' },
});

const es = (l: 'es'): Copy => ({
    eyebrow: 'En Solana mainnet desde el 3 de diciembre de 2026',
    title: 'Luxor Standard',
    subtitle: 'LXR es el token de utilidad del ecosistema Luxor Intelligence: medio de pago y de acceso para la superinteligencia Roosevelt, Royalty y Sterling Pay. Es un token Token-2022 estándar, sin código propio, controlado por un multisig de 4 de 6 firmas.',
    mintLabel: 'Dirección oficial del token (mint)', copy: 'Copiar', copied: 'Copiado', viewSolscan: 'Ver en Solscan',
    status: { active: 'Activo', launch: 'En el lanzamiento', planned: 'Previsto', development: 'En desarrollo', pending: 'Pendiente' },
    facts: { title: 'Datos del token', rows: [
        ['Nombre / ticker', 'Luxor Standard / LXR'],
        ['Red', 'Solana mainnet'],
        ['Estándar', 'Token-2022 (programa oficial de Solana)'],
        ['Decimales', '9'],
        ['Supply inicial', `${fmt(2_025_000_000, l)} LXR`],
        ['Comisión de transferencia', '1% (compromiso público: nunca más del 2%)'],
        ['Autoridad de congelamiento', 'Ninguna: nadie puede congelar tokens'],
        ['Autoridad de emisión', 'Multisig de Squads, 4 de 6 firmas'],
        ['Programa propio on-chain', 'Ninguno'],
    ]},
    distribution: { title: 'Reparto inicial', subtitle: 'Todo el supply se emitió directamente en vaults del multisig de Squads. Cualquier movimiento posterior exige 4 de 6 firmas y se ve on-chain.', vault: 'Vault',
        vaults: {
            reserve: { label: 'Reserva', desc: 'Estabilidad del ecosistema a largo plazo' },
            holding: { label: 'Holding estratégico', desc: 'Socios, asignaciones de la venta privada y crecimiento' },
            foundation: { label: 'Fundación Luxor', desc: 'Desarrollo del ecosistema y becas' },
            operations: { label: 'Operaciones y marketing', desc: 'Operación de la plataforma y difusión' },
            founder: { label: 'Fundador', desc: 'En el multisig; bloqueo público opcional en Streamflow' },
            liquidity: { label: 'Liquidez de lanzamiento (Meteora)', desc: 'LXR para el pool LXR/USDC; también tesorería de la venta privada' },
            airdrops: { label: 'Airdrops / ventas / liquidez', desc: 'Distribución a la comunidad' },
            founder_ops: { label: 'Fundador (operación)', desc: 'Gastos operativos' },
        }},
    authorities: { title: 'Quién controla qué', subtitle: 'Todos los poderes sobre el token están en el multisig de Squads. La wallet desplegadora temporal no conservó ninguna autoridad y quedó vacía.', rows: [
        { power: 'Emitir nuevos LXR', holder: 'Vault #0', address: 'HQ8eEKM88MWZ45sKaXoD3jf3fHUYQqYCgYeogRrejRe' },
        { power: 'Cambiar la comisión (máx. 2% comprometido)', holder: 'Vault #0', address: 'HQ8eEKM88MWZ45sKaXoD3jf3fHUYQqYCgYeogRrejRe' },
        { power: 'Cobrar las comisiones', holder: 'Vault #7', address: 'DdWG5ooDR84VfkM7nK5yTx9FnWNMQWk7NzTsTYQzBZmU' },
        { power: 'Cambiar nombre, logo y enlaces', holder: 'Vault #0', address: 'HQ8eEKM88MWZ45sKaXoD3jf3fHUYQqYCgYeogRrejRe' },
        { power: 'Congelar o quitar tokens', holder: 'Nadie', address: '' },
    ], note: 'Escáneres como Jupiter o RugCheck mostrarán "mint authority activa" y "comisión modificable". Es lo esperado: ambos poderes están en el multisig y limitados por las políticas públicas de esta página.' },
    fee: { title: 'Comisión de transferencia del 1%', subtitle: 'La comisión es el ingreso del ecosistema. La aplica el programa oficial Token-2022, no código propio.', points: [
        'Cada transferencia entre cuentas paga el 1%: pagos, envíos entre wallets y compras o ventas en pools. Emitir y quemar no pagan.',
        'Ejemplo: si envías 100 LXR, quien recibe obtiene 99 LXR y 1 LXR queda retenido para el ecosistema.',
        'El vault #7 (DdWG5ooDR84VfkM7nK5yTx9FnWNMQWk7NzTsTYQzBZmU) cobra el 100% de las comisiones retenidas periódicamente (por ejemplo cada mes) mediante una propuesta del multisig.',
        'Cualquier cambio del porcentaje se anuncia antes, necesita 4 de 6 firmas y se aplica unas 2 epochs de Solana (4–5 días) después. Nunca superará el 2%.',
    ],
    splitTitle: 'Cómo se reparten las comisiones cobradas',
    splitNote: 'El reparto lo ejecuta el multisig (4 de 6) después de cada cobro, y cada envío se publica con su transacción. Los módulos Excelsior (XLS) y USDX todavía no están activos: su parte se acumula en estos vaults hasta que se lancen. Mover comisiones entre vaults también es una transferencia y paga el 1%.',
    shares: {
        usdx_reserve: { label: 'Reserva de la stablecoin (USDX)', desc: 'Reserva para la futura stablecoin USDX' },
        excelsior_vault: { label: 'Vault Excelsior (XLS)', desc: 'Respaldo para el futuro módulo Excelsior (XLS)' },
        founder: { label: 'Parte del fundador', desc: 'Operación y desarrollo del equipo fundador' },
    }},
    emission: { title: 'Emisión "Nueva Generación"', subtitle: `${fmt(50_625_000, l)} LXR (2,5% del supply inicial) cada 5 años, siempre la misma cantidad y sin interés compuesto.`, points: [
        'Fecha: 1 de enero a las 11:59 p. m., hora de Salt Lake City (MST, UTC−7), de 2030, 2035, 2040 y así sucesivamente; equivale al 2 de enero a las 06:59 UTC.',
        'Destino: vault #30 (HVYWdBnuxjLqZRnixg3CrkFcZhXpoQxoDtRKydqra2Bx).',
        'La ejecuta y controla el multisig de Squads (4 de 6), no es automática. Cada emisión se anuncia unos 30 días antes y se publica la transacción.',
        'No se hacen emisiones fuera de este calendario.',
    ], nextLabel: 'Próxima emisión' },
    launch: { title: 'Seguridad del lanzamiento en Meteora', subtitle: 'En lugar de programar protecciones anti-bot dentro del token, LXR usa las protecciones auditadas y probadas de Meteora, el protocolo de liquidez de Solana donde abrirá el pool LXR/USDC.', items: [
        { title: 'Pool DAMM v2 LXR/USDC', desc: `Se crea con ${fmt(101_250_000, l)} LXR del vault #23 más USDC aportado por el equipo. Previsto para el lanzamiento oficial (1–5 de enero de 2027).`, status: 'launch' },
        { title: 'Comisión anti-sniper decreciente', desc: 'La comisión del pool empieza muy alta en la apertura (Meteora permite hasta el 99%) y baja con el tiempo hasta la normal. Los bots que compran en los primeros segundos pagan casi toda su compra como comisión.', status: 'launch' },
        { title: 'Comisión dinámica', desc: 'Comisión adicional opcional que sube automáticamente cuando hay mucha volatilidad, para proteger el pool de manipulaciones.', status: 'planned' },
        { title: 'Apertura programada', desc: 'El pool abre a una hora fija y anunciada, para que todos empiecen en igualdad de condiciones.', status: 'launch' },
        { title: 'Alpha Vault (opcional)', desc: 'Bóveda de Meteora donde la comunidad deposita antes de que empiece el trading y compra al mismo precio promedio, antes de que actúen los bots (modo proporcional o por orden de llegada, con lista blanca opcional).', status: 'planned' },
        { title: 'Bloqueo de la liquidez', desc: 'La posición del pool (un NFT) queda en el multisig. Meteora permite bloquearla por calendario o para siempre mientras sigue generando comisiones; el bloqueo se publicará.', status: 'planned' },
    ], note: 'Los parámetros finales (comisión inicial, duración, cantidad de USDC, Alpha Vault, bloqueo) se publicarán aquí antes de abrir el pool, después de comprobar en devnet que la comisión del 1% de Token-2022 funciona bien con el pool.' },
    vesting: { title: 'Vesting y bloqueos en Streamflow', subtitle: 'Streamflow es la plataforma de Solana para contratos de vesting y bloqueos de tokens. Una vez creado el contrato, ni siquiera el multisig puede retirar los tokens antes de su fecha.', items: [
        { title: 'Participantes de la venta privada', desc: 'Cada participante recibe un contrato de Streamflow con el plan acordado (12, 24 o 48 meses, liberación mensual). Las reclamaciones empiezan el 2 de enero de 2027 y se pueden seguir segundo a segundo.', status: 'launch' },
        { title: 'Bloqueo del fundador (opcional)', desc: 'La asignación del fundador (vault #5) ya está protegida por el multisig. Se puede añadir un bloqueo público en Streamflow; si se usa, el enlace se publicará aquí.', status: 'planned' },
        { title: 'Efecto de la comisión del 1%', desc: 'Depositar en un contrato es una transferencia y paga el 1%, igual que cada liberación al beneficiario. Los montos de los contratos son netos de esta comisión.', status: 'active' },
    ]},
    notEnabled: { title: 'Lo que LXR no puede hacer', subtitle: 'Las extensiones de Token-2022 se eligen al crear el token y no se pueden añadir después. LXR solo activó la comisión de transferencia y la metadata.', items: [
        { title: 'Sin congelamiento', desc: 'Nadie puede congelar una wallet.' },
        { title: 'Sin delegado permanente', desc: 'Nadie puede mover ni quemar tokens de tu wallet.' },
        { title: 'Sin transfer hook', desc: 'No se ejecuta código propio en cada transferencia.' },
        { title: 'Sin pausa', desc: 'Las transferencias no se pueden detener.' },
        { title: 'Sin saldos ocultos', desc: 'Sin transferencias confidenciales ni multiplicadores de saldo.' },
    ]},
    verify: { title: 'Verifícalo tú mismo', subtitle: 'No confíes, verifica. Todo lo de esta página se puede comprobar on-chain.', items: [
        { title: 'Solscan', desc: 'Supply, autoridades, extensiones, holders y la transacción de creación.' },
        { title: 'Squads', desc: 'El multisig, su umbral de 4 de 6 y cada propuesta.' },
        { title: 'RugCheck', desc: 'Informe de riesgo independiente del token.' },
        { title: 'Streamflow y Meteora', desc: 'Contratos de vesting, pool y bloqueo de liquidez, cuando se publiquen.' },
    ]},
    tools: { title: 'Plataformas que usa LXR', subtitle: 'Plataformas consolidadas de Solana en lugar de reinventarlas.', items: [
        { title: 'Squads', desc: 'Custodia multisig de todos los vaults y autoridades (4 de 6).', status: 'active', href: 'https://squads.so' },
        { title: 'Meteora', desc: 'Pool de liquidez LXR/USDC y protección anti-sniper.', status: 'launch', href: 'https://www.meteora.ag' },
        { title: 'Streamflow', desc: 'Contratos de vesting y bloqueos de tokens.', status: 'launch', href: 'https://app.streamflow.finance' },
        { title: 'Jupiter', desc: 'Agregador de swaps que enruta al pool, y verificación del token.', status: 'launch', href: 'https://jup.ag' },
        { title: 'Solscan / Orb', desc: 'Exploradores y análisis de holders.', status: 'active', href: 'https://solscan.io' },
        { title: 'DexScreener / Birdeye', desc: 'Gráficos de precio cuando abra el pool.', status: 'launch', href: 'https://dexscreener.com' },
        { title: 'RugCheck', desc: 'Informe público de riesgo.', status: 'active', href: 'https://rugcheck.xyz' },
        { title: 'Arweave', desc: 'Almacenamiento permanente de la metadata y el logo.', status: 'active', href: 'https://arweave.net' },
    ]},
    utility: { title: 'Para qué sirve LXR', subtitle: 'LXR se usa dentro de las aplicaciones de Luxor. Los precios se fijan en dólares y la app calcula el equivalente en LXR al pagar. Luxor paga el gas de la red (SOL) de sus usuarios.', items: [
        { title: 'Superinteligencia Roosevelt', desc: 'Pagar el uso, con descuentos y prioridad para quien tiene LXR.', status: 'development' },
        { title: 'Royalty', desc: 'Wallet y app financiera cripto del ecosistema.', status: 'development' },
        { title: 'Sterling Pay', desc: 'Pasarela de pagos cripto con multisig, lanzador de tokens y POS.', status: 'development' },
        { title: 'Futuras apps de Luxor', desc: 'Las nuevas aplicaciones aceptarán LXR a medida que se lancen.', status: 'planned' },
    ]},
    addresses: { title: 'Direcciones oficiales', subtitle: 'Compara siempre la dirección completa, no solo los primeros y últimos caracteres.', multisig: 'Multisig de Squads (4 de 6)', vault0: 'Vault #0: tesorería y autoridades del token', feeVault: 'Vault #7: cobro de comisiones', emissionVault: 'Vault #30: emisión Nueva Generación', treasury: 'Tesorería de la venta privada (vault #23)', scam: 'No existe otro token LXR oficial. Luxor nunca te pedirá fondos, frases semilla ni claves privadas por mensaje directo.' },
});
