import React from 'react';
import { HeartPulse } from 'lucide-react';

interface LogoProps {
  dark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ dark = false, size = 'md' }) => {
  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <div className="inline-flex items-center gap-2 select-none">
      <div className="w-9 h-9 rounded-xl bg-[#FF791F]/15 border border-[#FF791F]/30 flex items-center justify-center">
        <HeartPulse className="w-5 h-5 text-[#FF791F]" />
      </div>
      <span className={`font-bold tracking-tight ${textSizes[size]}`}>
        <span className="text-[#FF791F]">MediCare</span>{' '}
        <span className={dark ? 'text-white' : 'text-[#064E3B]'}>HMS</span>
      </span>
    </div>
  );
};
