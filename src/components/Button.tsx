import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  icon?: ReactNode;
};

export function Button({ variant = 'primary', icon, className = '', children, ...props }: ButtonProps) {
  const variants = {
    primary:
      'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg shadow-blue-600/20 hover:from-violet-700 hover:to-blue-700',
    secondary:
      'border border-violet-200 bg-white text-violet-700 hover:border-violet-300 hover:bg-violet-50',
    ghost: 'bg-violet-50 text-violet-700 hover:bg-violet-100',
  };

  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition sm:text-base disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {icon}
      <span className="inline-flex items-center gap-2 leading-none">{children}</span>
    </button>
  );
}
