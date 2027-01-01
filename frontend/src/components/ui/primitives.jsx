import React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7F8A]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06181D] disabled:pointer-events-none disabled:opacity-50 motion-safe:active:scale-[0.99]',
  {
    variants: {
      variant: {
        default: 'bg-[#0F7F8A] text-white shadow-primary hover:bg-[#0B6770]',
        secondary:
          'bg-slate-800/90 text-[#F8FAFC] hover:bg-slate-700/90 border border-slate-700/80',
        outline:
          'border border-slate-700/90 bg-[#0C252C] text-[#F8FAFC] hover:bg-slate-800/90 hover:border-slate-600',
        ghost: 'text-[#9DBBC0] hover:bg-slate-800/80 hover:text-[#F8FAFC]',
        destructive: 'bg-red-600 text-white shadow-sm hover:bg-red-500',
      },
      size: {
        default: 'h-9 px-4 py-2',
        sm: 'h-8 rounded-md px-3 text-xs font-medium',
        lg: 'h-11 rounded-xl px-5 text-sm font-semibold',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export const Button = React.forwardRef(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
);
Button.displayName = 'Button';

export const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'rounded-xl border border-slate-800/90 bg-[#0C252C] text-[#F8FAFC] shadow-card',
      className
    )}
    {...props}
  />
));
Card.displayName = 'Card';

export const Badge = ({ className, variant = 'secondary', ...props }) => {
  const variants = {
    default: 'border-indigo-500/35 bg-indigo-500/15 text-indigo-300',
    indigo: 'border-indigo-500/35 bg-indigo-500/15 text-indigo-300',
    teal: 'border-teal-500/35 bg-teal-500/15 text-teal-300',
    secondary: 'border-slate-700/90 bg-slate-800/80 text-slate-300',
    success: 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300',
    warning: 'border-amber-500/35 bg-amber-500/15 text-amber-300',
    danger: 'border-red-500/35 bg-red-500/15 text-red-300',
    outline: 'border-slate-700/90 bg-transparent text-[#9DBBC0]',
  };
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
        variants[variant] || variants.secondary,
        className
      )}
      {...props}
    />
  );
};

export const Input = React.forwardRef(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      'flex h-10 w-full rounded-lg border border-slate-700/90 bg-[#082026] px-3.5 py-2 text-sm text-[#F8FAFC] placeholder:text-slate-500 transition-colors focus-visible:outline-none focus-visible:border-[#0F7F8A] focus-visible:ring-2 focus-visible:ring-[#0F7F8A]/30 disabled:cursor-not-allowed disabled:opacity-50',
      className
    )}
    {...props}
  />
));
Input.displayName = 'Input';

export const Textarea = React.forwardRef(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'flex min-h-[100px] w-full rounded-lg border border-slate-700/90 bg-[#082026] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-500 transition-colors focus-visible:outline-none focus-visible:border-[#0F7F8A] focus-visible:ring-2 focus-visible:ring-[#0F7F8A]/30 disabled:cursor-not-allowed disabled:opacity-50 resize-y',
      className
    )}
    {...props}
  />
));
Textarea.displayName = 'Textarea';

export const Label = ({ className, ...props }) => (
  <label
    className={cn('text-sm font-medium text-slate-200 leading-none', className)}
    {...props}
  />
);
