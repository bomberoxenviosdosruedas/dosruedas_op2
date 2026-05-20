import dynamic from 'next/dynamic';
import HeroAnimado from '@/components/homenew/hero-animado';

// Dynamic imports for components below the fold to optimize LCP
const VisionSection = dynamic(() => import('@/components/homenew/vision-section'), {
  loading: () => <div className="h-96 animate-pulse bg-slate-100" />
});
const ServicesOverview = dynamic(() => import('@/components/homenew/services-overview'), {
  loading: () => <div className="h-96 animate-pulse bg-slate-50" />
});
const CTASection = dynamic(() => import('@/components/homenew/cta-section'), {
  loading: () => <div className="h-96 animate-pulse bg-slate-900" />
});

export default function Home() {
  return (
    <div className="flex flex-col overflow-x-hidden">
      <HeroAnimado />
      <VisionSection />
      <ServicesOverview />
      <CTASection />
    </div>
  );
}