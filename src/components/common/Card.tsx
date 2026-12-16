import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  padding = 'md',
  hover = false,
}) => {
  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={`
        bg-white rounded-2xl border border-[#DCE6F0] shadow-[0_2px_12px_rgba(7,24,45,0.04)]
        ${hover ? 'transition-all duration-200 hover:shadow-[0_8px_24px_rgba(7,24,45,0.08)] hover:-translate-y-0.5' : ''}
        ${paddings[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
  accentColor?: 'blue' | 'orange' | 'green' | 'navy';
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  trend,
  trendUp = true,
  accentColor = 'blue',
}) => {
  const iconBg = {
    blue: 'bg-[#DDF2FF] text-[#0756A6]',
    orange: 'bg-[#FF791F]/15 text-[#FF791F]',
    green: 'bg-[#16A36A]/15 text-[#16A36A]',
    navy: 'bg-[#07182D]/10 text-[#07182D]',
  };

  return (
    <Card hover className="flex items-start justify-between gap-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#52657A]">{title}</p>
        <p className="mt-2 text-2xl sm:text-3xl font-bold text-[#07182D]">{value}</p>
        {trend && (
          <p
            className={`mt-1.5 text-xs font-medium ${
              trendUp ? 'text-[#16A36A]' : 'text-[#DC3545]'
            }`}
          >
            {trend}
          </p>
        )}
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${iconBg[accentColor]}`}>
        {icon}
      </div>
    </Card>
  );
};
