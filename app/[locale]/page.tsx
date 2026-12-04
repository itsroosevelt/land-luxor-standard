import { getTranslations } from 'next-intl/server';
import { Hero } from '@/components/home/Hero';
import { BlueParticles } from '@/components/home/BlueParticles';
import { IconMarquee } from '@/components/home/IconMarquee';
import { TrustSection } from '@/components/home/TrustSection';
import { RiskNotice } from '@/components/legal/RiskNotice';
import {
  FactsStrip, WhatIsSection, EcosystemSection, UtilitySection, HowToGetSection, FutureSection, FaqSection, FinalCta,
} from '@/components/home/HomeSections';

export default async function HomePage() {
  const t = await getTranslations('HomePage');

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Luxor Standard",
    "url": "https://www.luxorstandard.com",
    "logo": "https://www.luxorstandard.com/assets/icons/luxor-logo.png",
    "sameAs": [
      "https://x.com/luxor_standard",
      "https://www.instagram.com/luxor_standard/",
      "https://discord.gg/pFgcmV45yn",
      "https://t.me/luxorstandard"
    ]
  };

  return (
    <div className="-mt-16 flex flex-col min-h-screen bg-black overflow-hidden font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <Hero
        eyebrow={t('eyebrow')}
        title={t('title')}
        subtitle={t('subtitle')}
        ctaText={t('cta_main')}
        ctaLink="/luxor"
      />
      <BlueParticles />
      <IconMarquee />
      <FactsStrip />
      <WhatIsSection />
      <UtilitySection />
      <HowToGetSection />
      <EcosystemSection />
      <TrustSection />
      <FutureSection />
      <FaqSection />
      <FinalCta />
      <RiskNotice className="pb-24 px-6" />
    </div>
  );
}
