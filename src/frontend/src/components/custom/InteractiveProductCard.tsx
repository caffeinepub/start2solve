import { useState } from 'react';
import { Badge } from '@/components/ui/badge';

interface InteractiveProductCardProps {
  title: string;
  description: string;
  image: string;
  features: string[];
  status?: 'available' | 'coming-soon';
  backContent?: React.ReactNode;
}

export default function InteractiveProductCard({
  title,
  description,
  image,
  features,
  status = 'available',
  backContent,
}: InteractiveProductCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="relative h-96 cursor-pointer perspective-1000"
      onClick={() => setIsFlipped(!isFlipped)}
      onKeyDown={(e) => e.key === 'Enter' && setIsFlipped(!isFlipped)}
      role="button"
      tabIndex={0}
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front */}
        <div className="absolute inset-0 backface-hidden bg-card border border-border rounded-2xl overflow-hidden">
          <div className="relative h-48 overflow-hidden">
            <img src={image} alt={title} className="w-full h-full object-cover" />
            {status === 'coming-soon' && (
              <Badge className="absolute top-4 right-4 bg-purple-600 text-white">Coming Soon</Badge>
            )}
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-muted-foreground text-sm">{description}</p>
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-6 flex flex-col justify-center">
          {backContent || (
            <div className="text-white">
              <h3 className="text-2xl font-bold mb-4">{title}</h3>
              <ul className="space-y-2">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex items-center">
                    <span className="h-2 w-2 rounded-full bg-white mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
