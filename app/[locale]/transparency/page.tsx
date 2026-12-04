import TransparencyClient from './TransparencyClient';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
    const { locale } = await params;
    return locale === 'es'
        ? { title: 'Transparencia en vivo | Luxor Standard', description: 'Supply de LXR, saldos de los vaults del multisig y reparto de comisiones, leídos en vivo desde Solana.' }
        : { title: 'Live Transparency | Luxor Standard', description: 'LXR supply, multisig vault balances and fee distribution, read live from Solana.' };
}

export default function Page() {
    return <TransparencyClient />;
}
