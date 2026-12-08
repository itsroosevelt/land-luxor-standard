'use client';

import React from 'react';
import { HeroSection } from './sections/HeroSection';
import { HeroDescriptionSection } from './sections/HeroDescriptionSection';
import { InfrastructureSection } from './sections/InfrastructureSection';
import { TechnicalSheetSection } from './sections/TechnicalSheetSection';
import { TokenomicsSection } from './sections/TokenomicsSection';
import { VestingSection } from './sections/VestingSection';
import { CommunicationSection } from './sections/CommunicationSection';
import { RoadmapSection } from './sections/RoadmapSection';
import { GovernanceDocsSection } from './sections/GovernanceDocsSection';
import { FaqCtaSection } from './sections/FaqCtaSection';
import { RiskNotice } from '@/components/legal/RiskNotice';

export default function PrivateSalePage() {
    return (
        <main className="min-h-screen bg-black text-white selection:bg-blue-500/30 font-sans pb-24">
            <HeroSection />
            <HeroDescriptionSection />
            <RiskNotice className="px-6 pb-16" />
            <InfrastructureSection />
            <TokenomicsSection />
            <GovernanceDocsSection />
            <TechnicalSheetSection />
            <RiskNotice className="px-6 py-16" />
            <VestingSection />
            <RoadmapSection />
            <FaqCtaSection />
            <CommunicationSection />
        </main>
    );
}
