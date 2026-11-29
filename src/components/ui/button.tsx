import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-control)] px-4 text-small font-medium no-underline transition-[transform,background-color,border-color,box-shadow,backdrop-filter] duration-[250ms] ease-[var(--ease-out)] hover:-translate-y-px active:translate-y-0 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-on-primary shadow-[0_6px_18px_color-mix(in_srgb,var(--primary)_28%,transparent),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-sm hover:bg-primary-hover hover:shadow-[0_10px_26px_color-mix(in_srgb,var(--primary)_36%,transparent),inset_0_1px_0_rgba(255,255,255,0.28)]',
        accent:
          'bg-accent text-on-accent shadow-[0_6px_18px_color-mix(in_srgb,var(--accent)_28%,transparent)] hover:brightness-105 hover:shadow-[0_10px_26px_color-mix(in_srgb,var(--accent)_35%,transparent)]',
        ghost:
          'bg-transparent text-ink-muted hover:bg-[var(--glass)] hover:text-ink hover:shadow-soft',
        glass:
          'glass text-ink hover:border-[color-mix(in_srgb,var(--primary)_35%,transparent)] hover:bg-[color-mix(in_srgb,var(--glass)_82%,var(--primary)_18%)] hover:shadow-glass',
        outline:
          'border border-control-border bg-[var(--glass)] text-ink backdrop-blur-sm hover:border-[color-mix(in_srgb,var(--primary)_45%,transparent)] hover:bg-primary-soft hover:shadow-soft',
      },
      size: {
        default: 'min-h-11 px-4',
        sm: 'min-h-11 px-3 text-caption',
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
