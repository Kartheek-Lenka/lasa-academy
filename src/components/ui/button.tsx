import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-control)] px-5 text-small font-medium no-underline transition-[transform,background-color,filter] duration-150 ease-[var(--ease-out)] hover:-translate-y-px disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-on-primary hover:bg-primary-hover',
        accent: 'bg-accent text-on-accent hover:brightness-105',
        ghost: 'bg-transparent text-ink hover:bg-primary-soft',
        glass: 'glass text-ink hover:brightness-110',
        outline: 'border border-control-border bg-transparent text-ink hover:bg-primary-soft',
      },
      size: {
        default: 'min-h-11 px-5',
        sm: 'min-h-11 px-4',
        lg: 'min-h-12 px-6 text-body',
        icon: 'h-11 w-11 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, type, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size }), className)}
        ref={ref}
        {...(asChild ? {} : { type: type ?? 'button' })}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';
