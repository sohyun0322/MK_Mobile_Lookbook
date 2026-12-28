import type { ReactNode } from 'react';
import { useScrollReveal } from '../animations/useScrollReveal';

export function Reveal({ children }: { children: ReactNode }) {
  const ref = useScrollReveal();

  return (
    <div ref={ref} className="reveal">
      {children}
    </div>
  );
}