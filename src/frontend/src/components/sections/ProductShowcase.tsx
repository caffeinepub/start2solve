import { useNavigate } from '@tanstack/react-router';
import AnimatedCard from '../custom/AnimatedCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Sparkles } from 'lucide-react';

const products = [
  {
    title: 'Auto Apply Jobs with AI',
    description: 'Automate your job applications with intelligent AI that matches your skills to opportunities.',
    image: '/assets/generated/product-auto-apply-jobs.dim_800x500.png',
    status: 'available',
    features: ['Smart Matching', 'Auto Applications', 'Resume Optimization', 'Interview Prep'],
    countries: ['USA', 'UK', 'Canada', 'India'],
  },
  {
    title: 'AI Business Advisor',
    description: 'Get strategic business insights powered by advanced AI analytics and market intelligence.',
    image: '/assets/generated/product-ai-business-advisor-teaser.dim_600x400.png',
    status: 'coming-soon',
    features: ['Market Analysis', 'Growth Strategies', 'Risk Assessment', 'Financial Forecasting'],
  },
  {
    title: 'AI Music Creation Tool',
    description: 'Create professional music tracks with AI-powered composition and production tools.',
    image: '/assets/generated/product-ai-music-tool-teaser.dim_600x400.png',
    status: 'coming-soon',
    features: ['AI Composition', 'Genre Mixing', 'Instant Production', 'Royalty-Free'],
  },
];

export default function ProductShowcase() {
  const navigate = useNavigate();

  return (
    <section className="py-20 md:py-32 bg-accent/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Products</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-primary">Products</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Revolutionary AI tools designed to transform how you work, create, and succeed.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {products.map((product, index) => (
            <AnimatedCard key={index}>
              <div className="bg-card border border-border rounded-2xl overflow-hidden h-full hover:border-primary/50 transition-all duration-300 group">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {product.status === 'coming-soon' && (
                    <Badge className="absolute top-4 right-4 bg-purple-600 text-white">Coming Soon</Badge>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{product.description}</p>
                  <ul className="space-y-2 mb-6">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-center">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  {product.countries && (
                    <div className="mb-4">
                      <p className="text-xs text-muted-foreground mb-2">Available in:</p>
                      <div className="flex flex-wrap gap-2">
                        {product.countries.map((country) => (
                          <Badge key={country} variant="outline" className="text-xs">
                            {country}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={() => navigate({ to: '/products' })}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 shadow-lg shadow-blue-500/30 group"
          >
            Explore All Products
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}
