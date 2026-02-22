import { useNavigate } from '@tanstack/react-router';
import AnimatedCard from '../custom/AnimatedCard';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Website Development',
    description: 'Stunning, high-performance websites that convert visitors into customers.',
    icon: '/assets/generated/service-web-dev.dim_128x128.png',
    features: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'Modern UI/UX'],
  },
  {
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile apps that users love.',
    icon: '/assets/generated/service-mobile-app.dim_128x128.png',
    features: ['iOS & Android', 'React Native', 'Flutter', 'Cloud Integration'],
  },
  {
    title: 'AI Tool Development',
    description: 'Custom AI solutions that automate and optimize your business processes.',
    icon: '/assets/generated/service-ai-tool.dim_128x128.png',
    features: ['Machine Learning', 'NLP', 'Computer Vision', 'Automation'],
  },
  {
    title: 'Custom Software',
    description: 'Tailored software solutions designed specifically for your unique needs.',
    icon: '/assets/generated/service-custom-software.dim_128x128.png',
    features: ['Scalable Architecture', 'API Development', 'Database Design', 'Cloud Deployment'],
  },
];

export default function ServicesGrid() {
  const navigate = useNavigate();

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive technology solutions to accelerate your business growth and digital transformation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-12">
          {services.map((service, index) => (
            <AnimatedCard key={index}>
              <div className="bg-card border border-border rounded-2xl p-6 h-full hover:border-primary/50 transition-all duration-300 group">
                <div className="mb-6">
                  <img
                    src={service.icon}
                    alt={service.title}
                    className="h-16 w-16 object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-center">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedCard>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={() => navigate({ to: '/services' })}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 shadow-lg shadow-blue-500/30 group"
          >
            View All Services
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}
