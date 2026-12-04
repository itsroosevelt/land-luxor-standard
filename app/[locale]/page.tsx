import { getTranslations } from 'next-intl/server';
import dynamic from 'next/dynamic';
import { Link } from '@/i18n/routing';
import { Hero } from '@/components/home/Hero';
import { BlueParticles } from '@/components/home/BlueParticles';
import { IconMarquee } from '@/components/home/IconMarquee';
import { InnovationSection } from '@/components/home/InnovationSection';
import { PhilosophySection } from '@/components/home/PhilosophySection';
import { ArchitectureSection } from '@/components/home/ArchitectureSection';
import { OneTokenSection } from '@/components/home/OneTokenSection';
import { RiskNotice } from '@/components/legal/RiskNotice';

import { TrustSection } from '@/components/home/TrustSection';

// Heavy/interactive sections loaded only when needed
const CTASection = dynamic(
  () => import('@/components/home/CTASection').then(m => ({ default: m.CTASection }))
);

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

      {/* Dedicated CTA Section */}
      <section className="relative w-full flex flex-col justify-center py-32 md:py-48 px-6 bg-transparent z-20">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            href="/luxor"
            className="group px-8 h-12 border border-white/20 hover:border-white/40 text-white rounded-full font-medium text-base transition-all duration-300 flex items-center justify-center"
          >
            <span>{(await getTranslations('HomePage'))('cta_main')}</span>
          </Link>
        </div>
        <RiskNotice className="mt-12" />
      </section>

      <InnovationSection />
      
      {/* Spacer Container */}
      <div className="w-full h-16 md:h-32 bg-black"></div>
      
      <PhilosophySection />
      <div className="w-full h-16 md:h-32 bg-black"></div>

      {/* Spacer Container */}
      <div className="w-full h-16 md:h-32 bg-black"></div>

      <ArchitectureSection />
      <OneTokenSection />
      
      <TrustSection />
      <div className="w-full h-16 md:h-32 bg-black"></div>

      <CTASection />
      <RiskNotice className="pb-24 px-6" />
    </div>
  );
}
