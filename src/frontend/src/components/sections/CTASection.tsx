import { useNavigate } from '@tanstack/react-router';
import PrimaryCTA from '../custom/PrimaryCTA';
import { Phone, Mail } from 'lucide-react';

export default function CTASection() {
  const navigate = useNavigate();

  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            Let's discuss how our AI-powered solutions can accelerate your growth and give you a competitive edge.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <PrimaryCTA
              text="Request Quote"
              icon={<Mail className="ml-2 h-5 w-5" />}
              onClick={() => navigate({ to: '/contact' })}
              variant="primary"
            />
            <PrimaryCTA
              text="Book a Call"
              icon={<Phone className="ml-2 h-5 w-5" />}
              onClick={() => navigate({ to: '/contact' })}
              variant="secondary"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
