import MetaTags from '@/components/layout/MetaTags';
import HomeHero3D from '@/components/sections/HomeHero3D';
import ServicesGrid from '@/components/sections/ServicesGrid';
import ProductShowcase from '@/components/sections/ProductShowcase';
import TrustSection from '@/components/sections/TrustSection';
import CTASection from '@/components/sections/CTASection';

export default function Home() {
  return (
    <>
      <MetaTags
        title="Home"
        description="Start2Solve - AI-first technology company delivering cutting-edge solutions for businesses worldwide. Transform your vision into reality with our expert team."
      />
      <HomeHero3D />
      <ServicesGrid />
      <ProductShowcase />
      <TrustSection />
      <CTASection />
    </>
  );
}
