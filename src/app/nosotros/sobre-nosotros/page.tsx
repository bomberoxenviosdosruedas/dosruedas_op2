
'use client';

import React from 'react';
import AboutHero from '@/components/about/about-hero';
import WhoWeAre from '@/components/about/who-we-are';
import CompanyValues from '@/components/about/company-values';
import CTASection from '@/components/homenew/cta-section';

export default function SobreNosotrosPage() {
  return (
    <div className="pt-16">
      <AboutHero />
      <WhoWeAre />
      <CompanyValues />
      <CTASection />
    </div>
  );
}
