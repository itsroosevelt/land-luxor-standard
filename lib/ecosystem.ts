// Ecosystem projects shown in the navbar and in the home carousel.
// Images in /assets/ecosystem are copies of the originals with a transparent
// background, trimmed and centered so every drawing has the same size.
export type EcosystemAsset = { image: string; title: string; href: string; external: boolean };

export function getEcosystemAssets(L: (en: string, es: string) => string): EcosystemAsset[] {
    return [
            {
                image: '/assets/ecosystem/eco-01.webp',
                title: 'LUXOR STANDARD | $LXR',
                href: 'https://luxorstandard.com/',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-02.webp',
                title: L('EXCELSIOR | $XLS · FUTURE', 'EXCELSIOR | $XLS · FUTURO'),
                href: 'https://excelsiorstandard.com/',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-03.webp',
                title: L('STABLECOIN | $USDX · FUTURE', 'STABLECOIN | $USDX · FUTURO'),
                href: 'https://occidentstandard.com/',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-04.webp',
                title: 'ROOSEVELT SUPER INTELLIGENCE | RSI',
                href: 'https://itsroosevelt.com/',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-05.webp',
                title: L('ROYALTY | CRYPTO WALLET & FINANCIAL APP', 'ROYALTY | WALLET Y APP FINANCIERA CRIPTO'),
                href: 'https://itsroyalty.us/',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-06.webp',
                title: L('STERLING PAY | PAYMENTS · POS · TOKEN LAUNCHER', 'STERLING PAY | PAGOS · POS · LANZADOR DE TOKENS'),
                href: 'https://itssterling.com/',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-07.webp',
                title: 'THE NEW GRAN COLOMBIA',
                href: 'https://itspormi.com/',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-08.webp',
                title: 'POR MI | ECUADOR',
                href: 'https://chat.whatsapp.com/IlBVqL8K5XW76JXS23pGgt',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-09.webp',
                title: 'POR MI | COLOMBIA',
                href: 'https://chat.whatsapp.com/DBqxD9iAT0S2xPZAMixrmk',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-10.webp',
                title: 'POR MI | VENEZUELA',
                href: 'https://chat.whatsapp.com/DBqxD9iAT0S2xPZAMixrmk',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-11.webp',
                title: 'POR MI | PANAMA',
                href: 'https://www.itspormi.com/',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-12.webp',
                title: 'UDREAMMS | YOUR DREAM IN AMERICA',
                href: 'https://udreamms.com/',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-13.webp',
                title: 'POR MI | THE NEW TECHNOLOGICAL REPUBLIC',
                href: 'https://itspormi.com/',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-14.webp',
                title: 'POR MI | UNITED STATES',
                href: 'https://itspormi.com/',
                external: true,
            },
    ];
}
