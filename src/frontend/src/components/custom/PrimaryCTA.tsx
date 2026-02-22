import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';

interface PrimaryCTAProps {
  text: string;
  icon?: React.ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

export default function PrimaryCTA({ text, icon, onClick, variant = 'primary' }: PrimaryCTAProps) {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = Date.now();

      setRipples((prev) => [...prev, { x, y, id }]);

      setTimeout(() => {
        setRipples((prev) => prev.filter((ripple) => ripple.id !== id));
      }, 600);
    }

    onClick();
  };

  return (
    <Button
      ref={buttonRef}
      size="lg"
      onClick={handleClick}
      className={`relative overflow-hidden font-semibold px-8 shadow-lg transition-all duration-300 ${
        variant === 'primary'
          ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-blue-500/30 hover:shadow-blue-500/50'
          : 'bg-card border-2 border-primary/50 hover:bg-primary/10 shadow-primary/20'
      }`}
    >
      <span className="relative z-10 flex items-center">
        {text}
        {icon}
      </span>
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute rounded-full bg-white/30 animate-ripple"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: 0,
            height: 0,
          }}
        />
      ))}
    </Button>
  );
}
