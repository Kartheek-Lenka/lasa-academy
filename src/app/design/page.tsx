import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Pagination } from '@/components/Pagination';
import { SubjectChip } from '@/components/SubjectChip';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ToastDemo } from '@/components/ToastDemo';
import { Container } from '@/components/primitives/Container';
import { EmptyState } from '@/components/primitives/EmptyState';
import { Eyebrow } from '@/components/primitives/Eyebrow';
import { Skeleton } from '@/components/primitives/Skeleton';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Component workbench',
  robots: { index: false, follow: false },
};

export default function DesignPage() {
  return (
    <div className="section-space">
      <Container>
        <header className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>/design · local workbench</Eyebrow>
            <h1 className="text-hero mt-3">Component workbench</h1>
            <p className="text-body mt-4 text-ink-muted">
              Every shared component in one place: themes, states, loading, empty, navigation and
              feedback.
            </p>
          </div>
          <ThemeToggle />
        </header>

        <section aria-labelledby="design-typography" className="mt-14">
          <h2 id="design-typography" className="text-section">
            Typography
          </h2>
          <div className="surface mt-6 grid gap-6 p-6 md:grid-cols-2">
            <div>
              <p className="text-hero">Everyone is studying.</p>
              <p className="text-section mt-4">Know where you stand.</p>
              <p className="text-h3 mt-4">Chapter by chapter.</p>
            </div>
            <div>
              <p className="text-body">Body · 16px · Onest</p>
              <p className="text-small mt-2 text-ink-muted">Small · 14px · muted ink</p>
              <p className="text-caption mt-2 text-ink-muted">Caption · 13px</p>
              <p className="text-small mt-4 font-mono">01:59:59 · JetBrains Mono</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="design-buttons" className="mt-14">
          <h2 id="design-buttons" className="text-section">
            Buttons and feedback
          </h2>
          <div className="surface mt-6 flex flex-wrap items-center gap-3 p-6">
            <Button variant="primary">Primary</Button>
            <Button variant="accent">Accent</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="glass">Glass</Button>
            <Button variant="outline">Outline</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="surface mt-4 p-6">
            <ToastDemo />
          </div>
        </section>

        <section aria-labelledby="design-surfaces" className="mt-14">
          <h2 id="design-surfaces" className="text-section">
            Surfaces and chips
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Card glass>
              <CardTitle>Glass</CardTitle>
              <CardDescription>blur(16px) saturate(140%) · 1px border</CardDescription>
            </Card>
            <Card>
              <CardTitle>Surface</CardTitle>
              <CardDescription>Opaque elevated background</CardDescription>
            </Card>
            <Card className="aurora-arc">
              <CardTitle>Subject chips</CardTitle>
              <div className="mt-4 flex flex-wrap gap-2">
                <SubjectChip label="P · Physics" tone="physics" />
                <SubjectChip label="C · Chemistry" tone="chemistry" />
                <SubjectChip label="M · Maths" tone="maths" />
              </div>
            </Card>
          </div>
        </section>

        <section aria-labelledby="design-navigation" className="mt-14">
          <h2 id="design-navigation" className="text-section">
            Navigation
          </h2>
          <div className="surface mt-6 space-y-6 p-6">
            <Breadcrumbs
              items={[
                { label: 'Exams', href: '/exams' },
                { label: 'TG EAPCET', href: '/exams/tg-eapcet' },
                { label: 'Overview' },
              ]}
            />
            <Pagination page={2} totalPages={4} hrefForPage={(page) => `/design?page=${page}`} />
          </div>
        </section>

        <section aria-labelledby="design-states" className="mt-14">
          <h2 id="design-states" className="text-section">
            States
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="surface p-6">
              <Skeleton className="h-8 w-1/2" />
              <Skeleton className="mt-4 h-4 w-3/4" />
              <Skeleton className="mt-2 h-4 w-2/3" />
              <Skeleton className="mt-6 h-24 w-full" />
            </div>
            <EmptyState
              title="Nothing here yet"
              description="Your real results will appear after your first test."
              action={<Button variant="outline">Take a free mock</Button>}
            />
          </div>
        </section>
      </Container>
    </div>
  );
}
