import { getTranslations } from 'next-intl/server';
import dynamic from 'next/dynamic';
import { Link } from '@/i18n/routing';
import { Hero } from '@/components/home/Hero';
import { BlueParticles } from '@/components/home/BlueParticles';
import { IconMarquee } from '@/components/home/IconMarquee';
import { InnovationSection } from '@/components/home/InnovationSection';
import { PhilosophySection } from '@/components/home/PhilosophySection';
import { ArchitectureSection } from '@/components/home/ArchitectureSection';
import { FloatingJoinButton } from '@/components/home/FloatingJoinButton';
import BracketsSectionClient from '@/components/home/BracketsSectionClient';
import { RiskNotice } from '@/components/legal/RiskNotice';

// Heavy/interactive sections loaded only when needed
const JoinSection = dynamic(() => import('@/components/home/JoinSection').then(m => m.JoinSection));
const ShowcaseSection = dynamic(() => import('@/components/home/ShowcaseSection').then(m => m.ShowcaseSection));
const FutureSection = dynamic(() => import('@/components/home/HomeSections').then(m => m.FutureSection));
const EcosystemSection = dynamic(() => import('@/components/home/HomeSections').then(m => m.EcosystemSection));
const TrustSection = dynamic(() => import('@/components/home/TrustSection').then(m => m.TrustSection));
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
      />
      <BlueParticles />
      <IconMarquee />

      <section className="relative w-full flex flex-col justify-center py-32 md:py-48 px-6 bg-transparent z-20">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link href="/luxor" className="px-8 h-12 border border-white/20 hover:border-white/40 text-white rounded-full font-medium text-base transition-all duration-300 flex items-center justify-center">
            {t('cta_main')}
          </Link>
          <Link href="/community" className="flex items-center justify-center px-8 h-12 bg-white hover:bg-gray-100 rounded-full transition-all text-base text-black font-semibold shadow-xl shadow-white/10">
            {t('join_cta')}
          </Link>
          <Link href="/transparency" className="px-8 h-12 border border-white/20 hover:border-white/40 text-blue-400 rounded-full font-medium text-base transition-all flex items-center justify-center">
            {t('cta.btn_buy')}
          </Link>
        </div>
      </section>

      <InnovationSection />
      <div className="w-full h-16 md:h-32 bg-black" />
      <PhilosophySection />
      <FloatingJoinButton />
      <div className="w-full h-16 md:h-32 bg-black" />
      <ArchitectureSection />

      <BracketsSectionClient />
      <FloatingJoinButton />

      <JoinSection />
      <ShowcaseSection />
      <FloatingJoinButton />

      <FutureSection />
      <EcosystemSection />
      <TrustSection />

      <CTASection />
      <RiskNotice className="pb-24 px-6" />
    </div>
  );
}
