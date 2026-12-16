import React from 'react';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

/**
 * Global MediCare HMS Button.
 * Strictly enforces the brand orange (#FF791F) background across all pages and actions.
 */
export const Button: React.FC<ButtonProps> = ({
  children,
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  className = '',
  disabled,
  type = 'button',
  ...props
}) => {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs gap-1.5 rounded-[8px]',
    md: 'px-4 py-2.5 text-sm gap-2 rounded-[10px]',
    lg: 'px-6 py-3 text-base gap-2.5 rounded-[12px]',
  };

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`
        inline-flex items-center justify-center font-semibold
        bg-[#FF791F] hover:bg-[#E96512] active:bg-[#D9560B]
        text-white shadow-sm hover:shadow-md
        transition-all duration-200 cursor-pointer
        disabled:opacity-55 disabled:cursor-not-allowed disabled:hover:bg-[#FF791F]
        focus:outline-none focus:ring-2 focus:ring-[#FF791F]/50 focus:ring-offset-1
        ${sizeClasses[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        leftIcon && <span className="shrink-0 flex items-center">{leftIcon}</span>
      )}
      <span>{children}</span>
      {!isLoading && rightIcon && (
        <span className="shrink-0 flex items-center">{rightIcon}</span>
      )}
    </button>
  );
};
