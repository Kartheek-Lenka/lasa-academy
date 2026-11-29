'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Link as ViewTransitionLink } from 'next-view-transitions';
import { cn } from '@/lib/utils';

export function RouteTransition({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn('route-transition', className)}>{children}</div>;
}

export type TransitionLinkProps = ComponentProps<typeof ViewTransitionLink>;

export function TransitionLink({ children, ...props }: TransitionLinkProps) {
  return <ViewTransitionLink {...props}>{children}</ViewTransitionLink>;
}
