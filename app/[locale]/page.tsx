import { getTranslations } from 'next-intl/server';
import dynamic from 'next/dynamic';
import { Hero } from '@/components/home/Hero';
import { BlueParticles } from '@/components/home/BlueParticles';
import { IconMarquee } from '@/components/home/IconMarquee';
import { InnovationSection } from '@/components/home/InnovationSection';
import { PhilosophySection } from '@/components/home/PhilosophySection';
import { ArchitectureSection } from '@/components/home/ArchitectureSection';
import { ConnectAppButton } from '@/components/home/ConnectAppButton';
import BracketsSectionClient from '@/components/home/BracketsSectionClient';

// Heavy/interactive sections loaded only when needed
const JoinSection = dynamic(() => import('@/components/home/JoinSection').then(m => m.JoinSection));
const ShowcaseSection = dynamic(() => import('@/components/home/ShowcaseSection').then(m => m.ShowcaseSection));
const FutureSection = dynamic(() => import('@/components/home/HomeSections').then(m => m.FutureSection));
const EcosystemSection = dynamic(() => import('@/components/home/HomeSections').then(m => m.EcosystemSection));
const TrustSection = dynamic(() => import('@/components/home/TrustSection').then(m => m.TrustSection));
const GiantsSection = dynamic(() => import('@/components/home/GiantsSection').then(m => m.GiantsSection));
const CTASection = dynamic(() => import('@/components/home/CTASection').then(m => m.CTASection));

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
    <div className="-mt-16 flex flex-col gap-8 md:gap-16 lg:gap-48 min-h-screen bg-black overflow-hidden font-sans">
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
        secondaryText={t('cta.btn_buy')}
        secondaryLink="/transparency"
      />
      <BlueParticles />
      <IconMarquee />

      {/* What it is and what it is for */}
      <InnovationSection />
      <PhilosophySection />

      {/* Products */}
      <JoinSection />
      <ShowcaseSection />
      <BracketsSectionClient />

      {/* How to get it */}
      <ArchitectureSection />
      <ConnectAppButton />

      {/* Trust, launch and what comes next */}
      <TrustSection />
      <CTASection />
      <FutureSection />
      <EcosystemSection />
      <GiantsSection />
    </div>
  );
}
