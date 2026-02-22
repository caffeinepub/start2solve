import { Shield, Zap, Users, TrendingUp } from 'lucide-react';

const trustPoints = [
  {
    icon: Shield,
    title: 'Confidence',
    description: 'Proven track record with 500+ successful projects delivered globally.',
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'Cutting-edge AI and technology solutions that keep you ahead of the curve.',
  },
  {
    icon: Users,
    title: 'Stability',
    description: 'Dedicated team of 50+ experts committed to your long-term success.',
  },
  {
    icon: TrendingUp,
    title: 'Scalability',
    description: 'Future-proof solutions designed to grow with your business needs.',
  },
];

export default function TrustSection() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Why Choose <span className="text-primary">Start2Solve</span>?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We're not just another tech company. We're your strategic partner in digital transformation, combining
              technical excellence with business intelligence to deliver solutions that drive real results.
            </p>
            <div className="space-y-6">
              {trustPoints.map((point, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <point.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{point.title}</h3>
                    <p className="text-muted-foreground">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Trust Badge */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-3xl p-8 lg:p-12 border border-primary/20">
              <div className="text-center">
                <img
                  src="/assets/generated/trust-badge.dim_150x150.png"
                  alt="Trust Badge"
                  className="h-32 w-32 mx-auto mb-6"
                />
                <h3 className="text-2xl font-bold mb-4">Founder-Led Excellence</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Every project receives direct attention from our leadership team. We're personally invested in your
                  success because your growth is our mission.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border">
                  <div>
                    <div className="text-3xl font-bold text-primary mb-1">98%</div>
                    <div className="text-sm text-muted-foreground">Client Satisfaction</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary mb-1">24/7</div>
                    <div className="text-sm text-muted-foreground">Support Available</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
