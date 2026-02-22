import { useNavigate } from '@tanstack/react-router';
import MetaTags from '@/components/layout/MetaTags';
import ComingSoonProduct from '@/components/sections/ComingSoonProduct';
import InteractiveProductCard from '@/components/custom/InteractiveProductCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Check, Globe } from 'lucide-react';

export default function Products() {
  const navigate = useNavigate();

  return (
    <>
      <MetaTags
        title="Products"
        description="Revolutionary AI-powered products including Auto Apply Jobs AI, AI Business Advisor, and AI Music Creation Tool. Transform how you work and create."
      />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-background via-background to-accent/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Our <span className="text-primary">Products</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Revolutionary AI tools designed to transform how you work, create, and succeed in the digital age.
            </p>
          </div>
        </div>
      </section>

      {/* Auto Apply Jobs AI - Featured Product */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/20">
                <img
                  src="/assets/generated/product-auto-apply-jobs.dim_800x500.png"
                  alt="Auto Apply Jobs with AI"
                  className="w-full h-auto"
                />
              </div>
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <Badge className="mb-4 bg-green-600 text-white">Available Now</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Auto Apply Jobs with AI</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Revolutionize your job search with intelligent AI that automatically matches your skills to
                opportunities and applies on your behalf. Save hours of manual work and never miss a perfect job
                opening again.
              </p>

              {/* Features */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-4 text-primary">Key Features</h3>
                <ul className="space-y-3">
                  {[
                    'Smart job matching based on your skills and preferences',
                    'Automated application submission to multiple platforms',
                    'AI-powered resume optimization for each position',
                    'Interview preparation with personalized tips',
                    'Real-time application tracking and analytics',
                  ].map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-4 text-primary">Benefits</h3>
                <ul className="space-y-2">
                  {[
                    'Save 10+ hours per week on job applications',
                    'Apply to 100+ relevant jobs automatically',
                    'Increase interview callbacks by 3x',
                    'Get hired faster with optimized applications',
                  ].map((benefit, idx) => (
                    <li key={idx} className="flex items-center text-sm text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary mr-2" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Target Countries */}
              <div className="mb-8">
                <div className="flex items-center mb-3">
                  <Globe className="h-5 w-5 text-primary mr-2" />
                  <h3 className="text-lg font-semibold text-primary">Available In</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['USA', 'UK', 'Canada', 'India'].map((country) => (
                    <Badge key={country} variant="outline" className="text-sm">
                      {country}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <Button
                size="lg"
                onClick={() => navigate({ to: '/contact' })}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 shadow-lg shadow-blue-500/30 group"
              >
                Get Early Access
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Coming Soon Products */}
      <section className="py-20 bg-accent/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Coming Soon</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Exciting new AI-powered tools in development. Be the first to know when they launch.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ComingSoonProduct
              name="AI Business Advisor"
              overview="Get strategic business insights powered by advanced AI analytics and market intelligence. Make data-driven decisions with confidence and stay ahead of market trends."
              roadmap="Expected launch: Q3 2026. Currently in beta testing with select partners."
              image="/assets/generated/product-ai-business-advisor-teaser.dim_600x400.png"
              features={[
                'Real-time market analysis and trends',
                'Competitive intelligence reports',
                'Growth strategy recommendations',
                'Financial forecasting and planning',
                'Risk assessment and mitigation',
              ]}
            />

            <ComingSoonProduct
              name="AI Music Creation Tool"
              overview="Create professional music tracks with AI-powered composition and production tools. From beats to melodies, generate royalty-free music in minutes."
              roadmap="Expected launch: Q4 2026. Early access program opening soon."
              image="/assets/generated/product-ai-music-tool-teaser.dim_600x400.png"
              features={[
                'AI-powered music composition',
                'Multiple genre support',
                'Instant production and mixing',
                'Royalty-free licensing',
                'Export in multiple formats',
              ]}
            />
          </div>
        </div>
      </section>

      {/* Interactive Showcase */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Interactive Product Showcase</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Click on any card to explore more details about our products.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <InteractiveProductCard
              title="Auto Apply Jobs AI"
              description="Automate your job search with intelligent AI"
              image="/assets/generated/product-auto-apply-jobs.dim_800x500.png"
              features={['Smart Matching', 'Auto Applications', 'Resume Optimization', 'Interview Prep']}
              status="available"
            />
            <InteractiveProductCard
              title="AI Business Advisor"
              description="Strategic insights powered by AI"
              image="/assets/generated/product-ai-business-advisor-teaser.dim_600x400.png"
              features={['Market Analysis', 'Growth Strategies', 'Risk Assessment', 'Financial Forecasting']}
              status="coming-soon"
            />
            <InteractiveProductCard
              title="AI Music Creation"
              description="Create professional music with AI"
              image="/assets/generated/product-ai-music-tool-teaser.dim_600x400.png"
              features={['AI Composition', 'Genre Mixing', 'Instant Production', 'Royalty-Free']}
              status="coming-soon"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to Transform Your Workflow?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of users already benefiting from our AI-powered products.
            </p>
            <Button
              size="lg"
              onClick={() => navigate({ to: '/contact' })}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 shadow-lg shadow-blue-500/30"
            >
              Get Started Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
