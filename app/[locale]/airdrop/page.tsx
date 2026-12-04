import { getTranslations } from 'next-intl/server';
import AirdropClient from './AirdropClient';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'Metadata.airdrop' });
    return { title: t('title'), description: t('description') };
}

export default function AirdropPage() {
    return <AirdropClient />;
}
