import { getTranslations } from 'next-intl/server';
import { ModuleStatusPage } from '@/components/modules/ModuleStatusPage';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'Metadata.luxOrigin' });
    return { title: t('title'), description: t('description') };
}

export default function LuxOriginPage() {
    return <ModuleStatusPage module="lxro" />;
}
