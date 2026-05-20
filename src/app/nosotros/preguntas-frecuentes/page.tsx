
'use client';

import React from 'react';
import FaqHero from '@/components/faq/faq-hero';
import FaqCategories from '@/components/faq/faq-categories';
import CTASection from '@/components/homenew/cta-section';

export default function PreguntasFrecuentesPage() {
  return (
    <div className="pt-16">
      <FaqHero />
      <FaqCategories />
      <CTASection />
    </div>
  );
}
