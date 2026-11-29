import type { ReactNode } from 'react';
import { Breadcrumbs, type Crumb } from './Breadcrumbs';
import { Container } from './primitives/Container';
import { Eyebrow } from './primitives/Eyebrow';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  crumbs: Crumb[];
  aside?: ReactNode;
}

export function PageHeader({ eyebrow, title, description, crumbs, aside }: PageHeaderProps) {
  return (
    <div className="aurora border-b border-border">
      <Container className="pb-10 pt-8 md:pb-14 md:pt-10">
        <Breadcrumbs items={crumbs} />
        <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-[62ch]">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="text-hero mt-3">{title}</h1>
            <p className="text-body mt-5 text-ink-muted">{description}</p>
          </div>
          {aside}
        </div>
      </Container>
    </div>
  );
}
