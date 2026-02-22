import { ReactNode } from 'react';

interface AnimatedCardProps {
  children: ReactNode;
}

export default function AnimatedCard({ children }: AnimatedCardProps) {
  return (
    <div className="group perspective-1000">
      <div className="transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20">
        {children}
      </div>
    </div>
  );
}
