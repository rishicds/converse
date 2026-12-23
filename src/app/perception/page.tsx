import React from 'react';
import Link from 'next/link';
import PerceptionPageWrapper from '@/components/Perception/PerceptionPageWrapper';
import PerceptionOverview from '@/components/Perception/PerceptionOverview';
import AIResearchSection from '@/components/Perception/AIResearchSection';
import PerceptionUnique from '@/components/Perception/PerceptionUnique';
import WhyClientsChooseUs from '@/components/Perception/WhyClientsChooseUs';
import HowBigDataAnalysisWorks from '@/components/Perception/HowBigDataAnalysisWorks';

const PerceptionPage = () => {
  return (
    <PerceptionPageWrapper>
      <PerceptionOverview />
      <div className="mt-8 md:mt-12 lg:mt-16 space-y-8 md:space-y-12 lg:space-y-16 overflow-hidden">
        <AIResearchSection />
        <PerceptionUnique />
        <WhyClientsChooseUs />
        <HowBigDataAnalysisWorks />
        <div className="flex justify-center pb-4">
          <Link
            href="/perception/unstructured"
            className="rounded-lg bg-[var(--button-primary)] px-8 py-3 font-medium text-white transition-colors hover:bg-[var(--button-primary-hover)]"
          >
            Know more
          </Link>
        </div>
      </div>
    </PerceptionPageWrapper>
  );
};

export default PerceptionPage;
