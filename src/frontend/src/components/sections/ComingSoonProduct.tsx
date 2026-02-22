import { Badge } from '@/components/ui/badge';
import AnimatedCard from '../custom/AnimatedCard';

interface ComingSoonProductProps {
  name: string;
  overview: string;
  roadmap: string;
  image: string;
  features: string[];
}

export default function ComingSoonProduct({ name, overview, roadmap, image, features }: ComingSoonProductProps) {
  return (
    <AnimatedCard>
      <div className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300">
        <div className="relative h-64 overflow-hidden">
          <img src={image} alt={name} className="w-full h-full object-cover" />
          <Badge className="absolute top-4 right-4 bg-purple-600 text-white">Coming Soon</Badge>
          <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
        </div>
        <div className="p-8">
          <h3 className="text-2xl font-bold mb-4">{name}</h3>
          <p className="text-muted-foreground mb-6 leading-relaxed">{overview}</p>
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-primary mb-3">Key Features:</h4>
            <ul className="space-y-2">
              {features.map((feature, idx) => (
                <li key={idx} className="text-sm text-muted-foreground flex items-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary mr-2" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="pt-6 border-t border-border">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Roadmap:</span> {roadmap}
            </p>
          </div>
        </div>
      </div>
    </AnimatedCard>
  );
}
