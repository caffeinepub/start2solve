import { useNavigate } from '@tanstack/react-router';
import MetaTags from '@/components/layout/MetaTags';
import ProcessTimeline from '@/components/sections/ProcessTimeline';
import AnimatedCard from '@/components/custom/AnimatedCard';
import { Button } from '@/components/ui/button';
import { ArrowRight, Check } from 'lucide-react';

const services = [
  {
    title: 'Website Development',
    description:
      'Create stunning, high-performance websites that convert visitors into customers. Our expert team builds responsive, SEO-optimized sites that deliver exceptional user experiences.',
    icon: '/assets/generated/service-web-dev.dim_128x128.png',
    benefits: [
      'Responsive design that works on all devices',
      'SEO optimization for better search rankings',
      'Lightning-fast loading speeds',
      'Modern UI/UX that engages users',
      'Secure and scalable architecture',
    ],
    targetCustomers: 'Startups, SMBs, Enterprises looking to establish or enhance their online presence',
  },
  {
    title: 'Mobile App Development',
    description:
      'Build native and cross-platform mobile applications that users love. From concept to deployment, we create apps that drive engagement and business growth.',
    icon: '/assets/generated/service-mobile-app.dim_128x128.png',
    benefits: [
      'iOS and Android native development',
      'Cross-platform solutions with React Native & Flutter',
      'Seamless cloud integration',
      'Intuitive user interfaces',
      'App Store optimization and deployment',
    ],
    targetCustomers: 'Businesses seeking to reach mobile audiences and enhance customer engagement',
  },
  {
    title: 'AI Tool Development',
    description:
      'Harness the power of artificial intelligence to automate processes, gain insights, and transform your business operations with custom AI solutions.',
    icon: '/assets/generated/service-ai-tool.dim_128x128.png',
    benefits: [
      'Machine learning model development',
      'Natural language processing solutions',
      'Computer vision applications',
      'Intelligent automation systems',
      'Predictive analytics and insights',
    ],
    targetCustomers: 'Forward-thinking companies ready to leverage AI for competitive advantage',
  },
  {
    title: 'Custom Software Solutions',
    description:
      'Get tailored software solutions designed specifically for your unique business needs. We build scalable, maintainable systems that grow with you.',
    icon: '/assets/generated/service-custom-software.dim_128x128.png',
    benefits: [
      'Scalable architecture design',
      'RESTful API development',
      'Database design and optimization',
      'Cloud deployment and DevOps',
      'Ongoing maintenance and support',
    ],
    targetCustomers: 'Organizations with specific requirements that off-the-shelf solutions cannot meet',
  },
];

export default function Services() {
  const navigate = useNavigate();

  return (
    <>
      <MetaTags
        title="Services"
        description="Comprehensive technology solutions including website development, mobile apps, AI tools, and custom software. Accelerate your business growth with Start2Solve."
      />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-background via-background to-accent/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Comprehensive technology solutions designed to accelerate your business growth and digital transformation.
              From concept to deployment, we deliver excellence at every stage.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <AnimatedCard key={index}>
                <div className="bg-card border border-border rounded-2xl p-8 lg:p-12 hover:border-primary/50 transition-all duration-300">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    {/* Icon & Title */}
                    <div className="lg:col-span-1">
                      <img
                        src={service.icon}
                        alt={service.title}
                        className="h-20 w-20 object-contain mb-4"
                      />
                      <h2 className="text-2xl font-bold mb-3">{service.title}</h2>
                      <p className="text-muted-foreground text-sm mb-6">{service.description}</p>
                      <Button
                        onClick={() => navigate({ to: '/contact' })}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold group"
                      >
                        Request Quote
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>

                    {/* Benefits */}
                    <div className="lg:col-span-1">
                      <h3 className="text-lg font-semibold mb-4 text-primary">Key Benefits</h3>
                      <ul className="space-y-3">
                        {service.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start">
                            <Check className="h-5 w-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground text-sm">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Target Customers */}
                    <div className="lg:col-span-1">
                      <h3 className="text-lg font-semibold mb-4 text-primary">Perfect For</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{service.targetCustomers}</p>
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <ProcessTimeline />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's discuss your project and create a solution that exceeds your expectations.
            </p>
            <Button
              size="lg"
              onClick={() => navigate({ to: '/contact' })}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 shadow-lg shadow-blue-500/30"
            >
              Contact Us Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
