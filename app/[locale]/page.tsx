import { getTranslations } from 'next-intl/server';
import dynamic from 'next/dynamic';
import { Hero } from '@/components/home/Hero';
import { BlueParticles } from '@/components/home/BlueParticles';
import { IconMarquee } from '@/components/home/IconMarquee';
import { InnovationSection } from '@/components/home/InnovationSection';
import { PhilosophySection } from '@/components/home/PhilosophySection';
import { ArchitectureSection } from '@/components/home/ArchitectureSection';
import { CommunityChannels } from '@/components/home/CommunityChannels';
import { FloatingJoinButton } from '@/components/home/FloatingJoinButton';
import { ConnectAppButton } from '@/components/home/ConnectAppButton';
import BracketsSectionClient from '@/components/home/BracketsSectionClient';
import { RiskNotice } from '@/components/legal/RiskNotice';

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
        secondaryText={t('cta.btn_buy')}
        secondaryLink="/transparency"
      />
      <BlueParticles />
      <IconMarquee />

      <section className="relative w-full flex flex-col justify-center py-32 md:py-48 px-6 bg-transparent z-20">
        <div>
          <CommunityChannels />
        </div>
        <RiskNotice className="mt-12" />
      </section>

      <InnovationSection />
      <div className="w-full h-16 md:h-32 bg-black" />
      <PhilosophySection />
      <div className="w-full h-16 md:h-32 bg-black" />
      <ArchitectureSection />
      <ConnectAppButton />

      <BracketsSectionClient />

      <JoinSection />
      <ShowcaseSection />
      <FloatingJoinButton />

      <FutureSection />
      <EcosystemSection />
      <TrustSection />
      <GiantsSection />

      <CTASection />
    </div>
  );
}
