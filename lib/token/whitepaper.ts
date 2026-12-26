/**
 * Narrative of the /whitepaper page (en/es). Token figures, vaults and rules are NOT repeated here:
 * the page reads them from lib/token/lxr.ts and lib/token/copy.ts.
 */
type Section = { heading: string; paragraphs: string[] };

export const WHITEPAPER = {
    en: {
        title: 'Luxor Standard (LXR) Whitepaper',
        version: 'Version 1.0 · December 2026',
        summary: 'Why LXR exists, where it is used, how it works and what its risks are.',
        notice: 'This document is informative. It is not an offer to sell or a solicitation to buy securities or any financial product, it has not been reviewed or approved by any authority, and it is not investment advice.',
        purpose: [
            { heading: '1. Purpose', paragraphs: [
                'Luxor Standard (LXR) is the utility token of the Luxor Intelligence ecosystem. It is the means of payment and access that connects the ecosystem applications, so that one token works across all of them.',
                'The ecosystem brings together applications, services and tools designed to help individuals, entrepreneurs and businesses take part in a new digital economy with more efficient and accessible products.',
            ]},
            { heading: '2. The problem it addresses', paragraphs: [
                'Using digital services and Web3 today usually means separate accounts, separate means of payment and network fees that each person has to understand and cover on their own.',
                'Inside Luxor applications, prices are set in dollars, the app calculates the LXR equivalent at payment time and Luxor pays the network gas (SOL) for its users. The person only needs LXR.',
            ]},
            { heading: '3. The ecosystem', paragraphs: [
                'Roosevelt Super Intelligence: AI agents that reason, use tools and connect to blockchain services to help people and businesses analyze, decide and automate work.',
                'Royalty: a crypto wallet and financial app where you keep your keys. Royalty is not a bank.',
                'Sterling: multisig, token launcher and crypto payments with point of sale for merchants.',
                'Krown: a social network that connects Web3, social media and the real world.',
                'These products are in development. This document does not promise that they will be available on a given date.',
            ]},
        ] as Section[],
        sale: { heading: 'Private sale', paragraphs: [
            'A private sale ran from May 15 to October 31, 2026 and is closed. Luxor does not run a public presale. Participants claim their tokens through Streamflow contracts from January 2, 2027, according to their plan.',
        ]} as Section,
        risks: { heading: 'Risks', paragraphs: [
            'Crypto-assets are volatile and you can lose everything you put in. There may be no liquidity to sell. Products described here may be delayed or never ship. Laws may change.',
            'The multisig can issue the scheduled emission and change the transfer fee within the limits described. No external security audit has been published yet.',
        ]} as Section,
        labels: { token: 'The token', fee: 'Transfer fee and use of fees', distribution: 'Initial distribution', emission: 'Emission', governance: 'Control and governance', launch: 'Launch and liquidity', vesting: 'Vesting and locks', limits: 'What LXR cannot do', official: 'Official token address', more: 'Read the full risk statement' },
    },
    es: {
        title: 'Whitepaper de Luxor Standard (LXR)',
        version: 'Versión 1.0 · Diciembre de 2026',
        summary: 'Por qué existe LXR, dónde se usa, cómo funciona y cuáles son sus riesgos.',
        notice: 'Este documento es informativo. No es una oferta de venta ni una solicitud de compra de valores ni de ningún producto financiero, no ha sido revisado ni aprobado por ninguna autoridad y no es asesoría de inversión.',
        purpose: [
            { heading: '1. Propósito', paragraphs: [
                'Luxor Standard (LXR) es el token de utilidad del ecosistema Luxor Intelligence. Es el medio de pago y de acceso que conecta las aplicaciones del ecosistema, para que un solo token sirva en todas.',
                'El ecosistema reúne aplicaciones, servicios y herramientas diseñados para que personas, emprendedores y empresas participen en una nueva economía digital con productos más eficientes y accesibles.',
            ]},
            { heading: '2. El problema que aborda', paragraphs: [
                'Usar servicios digitales y Web3 hoy suele exigir cuentas separadas, medios de pago separados y comisiones de red que cada persona tiene que entender y cubrir por su cuenta.',
                'Dentro de las aplicaciones de Luxor los precios se fijan en dólares, la app calcula el equivalente en LXR al momento de pagar y Luxor paga el gas de la red (SOL) por sus usuarios. La persona solo necesita LXR.',
            ]},
            { heading: '3. El ecosistema', paragraphs: [
                'Roosevelt Super Intelligence: agentes de IA que razonan, usan herramientas y se conectan a servicios blockchain para ayudar a personas y empresas a analizar, decidir y automatizar trabajo.',
                'Royalty: wallet cripto y app financiera donde tú guardas tus claves. Royalty no es un banco.',
                'Sterling: multisig, lanzador de tokens y pagos cripto con punto de venta para comercios.',
                'Krown: red social que conecta Web3, redes sociales y el mundo real.',
                'Estos productos están en desarrollo. Este documento no promete que estén disponibles en una fecha determinada.',
            ]},
        ] as Section[],
        sale: { heading: 'Venta privada', paragraphs: [
            'Hubo una venta privada del 15 de mayo al 31 de octubre de 2026 y está cerrada. Luxor no realiza preventa pública. Los participantes reclaman sus tokens mediante contratos de Streamflow desde el 2 de enero de 2027, según su plan.',
        ]} as Section,
        risks: { heading: 'Riesgos', paragraphs: [
            'Los criptoactivos son volátiles y puedes perder todo lo que aportes. Puede no haber liquidez para vender. Los productos descritos pueden retrasarse o no llegar. Las leyes pueden cambiar.',
            'El multisig puede ejecutar la emisión programada y cambiar la comisión de transferencia dentro de los límites descritos. Todavía no se ha publicado una auditoría de seguridad externa.',
        ]} as Section,
        labels: { token: 'El token', fee: 'Comisión de transferencia y uso de las comisiones', distribution: 'Reparto inicial', emission: 'Emisión', governance: 'Control y gobierno', launch: 'Lanzamiento y liquidez', vesting: 'Vesting y bloqueos', limits: 'Lo que LXR no puede hacer', official: 'Dirección oficial del token', more: 'Leer la declaración de riesgos completa' },
    },
};
