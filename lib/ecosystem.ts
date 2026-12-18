// Ecosystem projects shown in the navbar and in the home carousel.
export type EcosystemAsset = { image: string; title: string; href: string; external: boolean };

export function getEcosystemAssets(L: (en: string, es: string) => string): EcosystemAsset[] {
    return [
            {
                image: '/assets/icons/luxor-sphere-original.webp',
                title: 'LUXOR STANDARD | $LXR',
                href: 'https://luxorstandard.com/',
                external: true,
            },
            {
                image: 'https://firebasestorage.googleapis.com/v0/b/landluxor.firebasestorage.app/o/Ecosystem%2FWhatsApp%20Image%202026-07-27%20at%209.35.45%20AM.jpeg?alt=media&token=b09d84e7-061b-45e6-972b-f02d3cbb19dc',
                title: L('EXCELSIOR | $XLS · FUTURE', 'EXCELSIOR | $XLS · FUTURO'),
                href: 'https://excelsiorstandard.com/',
                external: true,
            },
            {
                image: 'https://firebasestorage.googleapis.com/v0/b/landluxor.firebasestorage.app/o/Ecosystem%2FWhatsApp%20Image%202026-07-09%20at%209.44.56%20AM.jpeg?alt=media&token=531b81b9-652c-4aa0-8652-c2de6c531e6e',
                title: L('STABLECOIN | $USDX · FUTURE', 'STABLECOIN | $USDX · FUTURO'),
                href: 'https://occidentstandard.com/',
                external: true,
            },
            {
                image: 'https://firebasestorage.googleapis.com/v0/b/landluxor.firebasestorage.app/o/Ecosystem%2Frai-logo.jpg?alt=media&token=a091e66f-596e-451b-bd46-b3672d352d9e',
                title: 'ROOSEVELT SUPER INTELLIGENCE | RSI',
                href: 'https://itsroosevelt.com/',
                external: true,
            },
            {
                image: 'https://firebasestorage.googleapis.com/v0/b/landluxor.firebasestorage.app/o/Ecosystem%2FWhatsApp%20Image%202026-08-23%20at%207.04.34%20AM.jpeg?alt=media&token=e577ab9e-4bde-465f-9d0c-b3f7ae93961c',
                title: L('ROYALTY | CRYPTO WALLET & FINANCIAL APP', 'ROYALTY | WALLET Y APP FINANCIERA CRIPTO'),
                href: 'https://itsroyalty.us/',
                external: true,
            },
            {
                image: 'https://firebasestorage.googleapis.com/v0/b/landluxor.firebasestorage.app/o/Ecosystem%2FWhatsApp%20Image%202026-07-09%20at%209.44.55%20AM%20(1).jpeg?alt=media&token=88e66557-972f-4081-8583-fd1f772d83b9',
                title: L('STERLING PAY | PAYMENTS · POS · TOKEN LAUNCHER', 'STERLING PAY | PAGOS · POS · LANZADOR DE TOKENS'),
                href: 'https://itssterling.com/',
                external: true,
            },
            {
                image: 'https://firebasestorage.googleapis.com/v0/b/landluxor.firebasestorage.app/o/Ecosystem%2Fcropped_circle_image%20(2).png?alt=media&token=ca8a774d-be5d-4e3c-911a-7301f04a661d',
                title: 'THE NEW GRAN COLOMBIA',
                href: 'https://itspormi.com/',
                external: true,
            },
            {
                image: 'https://firebasestorage.googleapis.com/v0/b/landluxor.firebasestorage.app/o/Ecosystem%2Fcropped_circle_image%20(5).png?alt=media&token=8552834b-7d13-4e8c-a2bc-74742055e2c1',
                title: 'POR MI | ECUADOR',
                href: 'https://chat.whatsapp.com/IlBVqL8K5XW76JXS23pGgt',
                external: true,
            },
            {
                image: 'https://firebasestorage.googleapis.com/v0/b/landluxor.firebasestorage.app/o/Ecosystem%2Fcropped_circle_image%20(6).png?alt=media&token=d045b215-0ab1-4772-8110-6ad5e697d769',
                title: 'POR MI | COLOMBIA',
                href: 'https://chat.whatsapp.com/DBqxD9iAT0S2xPZAMixrmk',
                external: true,
            },
            {
                image: 'https://firebasestorage.googleapis.com/v0/b/landluxor.firebasestorage.app/o/Ecosystem%2Fcropped_circle_image%20(7).png?alt=media&token=792a5408-6a1c-44d9-8cab-1cd15646a299',
                title: 'POR MI | VENEZUELA',
                href: 'https://chat.whatsapp.com/DBqxD9iAT0S2xPZAMixrmk',
                external: true,
            },
            {
                image: 'https://firebasestorage.googleapis.com/v0/b/landluxor.firebasestorage.app/o/Ecosystem%2Fcropped_circle_image%20(4).png?alt=media&token=1eb162ea-12e5-4e62-bc16-938a8f14738c',
                title: 'POR MI | PANAMA',
                href: 'https://www.itspormi.com/',
                external: true,
            },
            {
                image: 'https://firebasestorage.googleapis.com/v0/b/landluxor.firebasestorage.app/o/Ecosystem%2FWhatsApp%20Image%202026-07-13%20at%2010.02.08%20AM.jpeg?alt=media&token=4dc67b27-5ba1-4293-acd7-2d2895c4538f',
                title: 'UDREAMMS | YOUR DREAM IN AMERICA',
                href: 'https://udreamms.com/',
                external: true,
            },
            {
                image: 'https://firebasestorage.googleapis.com/v0/b/landluxor.firebasestorage.app/o/Ecosystem%2Fpor-mi-america.png?alt=media&token=9a28c490-8674-4434-8dc1-67c0a9ce60db',
                title: 'POR MI | THE NEW TECHNOLOGICAL REPUBLIC',
                href: 'https://itspormi.com/',
                external: true,
            },
            {
                image: 'https://firebasestorage.googleapis.com/v0/b/landluxor.firebasestorage.app/o/Ecosystem%2FGemini_Generated_Image_m0uwrzm0uwrzm0uw.jpg?alt=media&token=5174b9f6-335f-49dd-8995-d82e6169e599',
                title: 'POR MI | UNITED STATES',
                href: 'https://itspormi.com/',
                external: true,
            },
    ];
}
