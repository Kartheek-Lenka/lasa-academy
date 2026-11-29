import type { ReactNode } from 'react';
import { DashboardNav } from '@/components/DashboardNav';
import { Container } from '@/components/primitives/Container';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Container className="pt-6">
        <DashboardNav />
      </Container>
      {children}
    </>
  );
}
