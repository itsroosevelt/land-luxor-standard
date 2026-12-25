// Ecosystem projects shown in the navbar and in the home carousel.
// Images in /assets/ecosystem are copies of the originals with a transparent
// background, trimmed and centered so every drawing has the same size.
// `round` marks artwork that is already a circle, so it fills the orbit container edge to edge.
export type EcosystemAsset = { image: string; title: string; href: string; external: boolean; round?: boolean; small?: boolean };

export function getEcosystemAssets(L: (en: string, es: string) => string): EcosystemAsset[] {
    return [
            {
                image: '/assets/ecosystem/eco-01.webp',
                small: true,
                title: 'Luxor Standard | $LXR',
                href: 'https://luxorstandard.com/',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-02.webp',
                small: true,
                title: 'Excelsior Standard | $XLS',
                href: 'https://excelsiorstandard.com/',
                external: true,
            },
            {
                image: '/assets/ecosystem/usdx.webp',
                round: true,
                title: 'Occident Standard | $USDX',
                href: 'https://occidentstandard.com/',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-04.webp',
                small: true,
                title: 'Roosevelt Super Intelligence | RSI',
                href: 'https://itsroosevelt.com/',
                external: true,
            },
            {
                image: '/assets/ecosystem/royalty.webp',
                round: true,
                title: L('Royalty | Crypto wallet & financial app', 'Royalty | Wallet y app financiera cripto'),
                href: 'https://itsroyalty.us/',
                external: true,
            },
            {
                image: '/assets/ecosystem/sterling.webp',
                round: true,
                title: 'Sterling | Multisig · Launcher · POS',
                href: 'https://itssterling.com/',
                external: true,
            },
            {
                image: '/assets/ecosystem/krown.webp',
                round: true,
                title: L('Krown | Social Media', 'Krown | Redes sociales'),
                href: '/',
                external: false,
            },
            {
                image: '/assets/ecosystem/eco-07.webp',
                title: 'The New Gran Colombia',
                href: 'https://itspormi.com/',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-08.webp',
                title: 'Por Mi | Ecuador',
                href: 'https://chat.whatsapp.com/IlBVqL8K5XW76JXS23pGgt',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-09.webp',
                title: 'Por Mi | Colombia',
                href: 'https://chat.whatsapp.com/DBqxD9iAT0S2xPZAMixrmk',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-10.webp',
                title: 'Por Mi | Venezuela',
                href: 'https://chat.whatsapp.com/DBqxD9iAT0S2xPZAMixrmk',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-11.webp',
                title: 'Por Mi | Panama',
                href: 'https://www.itspormi.com/',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-12.webp',
                round: true,
                title: 'uDreamms | Your Dream in America',
                href: 'https://udreamms.com/',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-13.webp',
                title: 'New Technological Republic',
                href: 'https://itspormi.com/',
                external: true,
            },
            {
                image: '/assets/ecosystem/eco-14.webp',
                title: 'Por Mi | United States',
                href: 'https://itspormi.com/',
                external: true,
            },
    ];
}
