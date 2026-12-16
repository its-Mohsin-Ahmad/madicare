import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface MaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * GSAP clip-path mask reveal for headings and sections.
 */
export const MaskReveal: React.FC<MaskRevealProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: 'inset(0 0 100% 0)', y: 24, opacity: 0 },
        {
          clipPath: 'inset(0 0 0% 0)',
          y: 0,
          opacity: 1,
          duration: 0.75,
          delay,
          ease: 'power3.out',
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
