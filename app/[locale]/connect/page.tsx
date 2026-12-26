import type { Metadata } from 'next';
import { ConnectClient } from './ConnectClient';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    return {
        title: locale === 'es' ? 'Consigue LXR | Luxor' : 'Get LXR | Luxor',
        robots: { index: false, follow: false },
    };
}

export default function ConnectPage() {
    return <ConnectClient />;
}
