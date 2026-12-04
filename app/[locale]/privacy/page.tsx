import { LegalPage, legalMetadata } from '@/components/legal/LegalPage';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
    const { locale } = await params;
    return legalMetadata('privacy', locale);
}

export default async function Page({ params }: Props) {
    const { locale } = await params;
    return <LegalPage doc="privacy" locale={locale} />;
}
