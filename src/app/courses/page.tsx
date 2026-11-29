import type { Metadata } from 'next';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { Container } from '@/components/primitives/Container';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { courses } from '@/lib/data/catalog';
import { PLACEHOLDERS } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'Courses',
  description: 'Structured course tracks with clearly marked placeholder prices.',
};

export default function CoursesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Courses"
        title="Structure, when you want it"
        description="Course contents are shown as examples. Prices and durations are placeholders until confirmed."
        crumbs={[{ label: 'Courses' }]}
      />
      <Container className="py-14">
        <div className="grid gap-5 md:grid-cols-3">
          {courses.map((course, index) => (
            <Reveal key={course.id} delay={index * 0.08}>
              <Link href={`/courses/${course.id}`} className="block h-full no-underline">
                <Card glass className="h-full">
                  <p className="text-caption uppercase tracking-[0.14em] text-ink-muted">
                    {course.examId.replace('-', ' ')}
                  </p>
                  <CardTitle className="mt-4">{course.title}</CardTitle>
                  <CardDescription className="mt-3">{course.summary}</CardDescription>
                  <ul className="mt-6 space-y-2">
                    {course.includes.map((item) => (
                      <li key={item} className="flex gap-2 text-small">
                        <Check
                          size={16}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-success"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="text-h3 mt-6">{course.price}</p>
                  <p className="text-caption mt-1 text-ink-muted">{course.duration}</p>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="text-caption mt-10 text-ink-muted">
          Placeholder price: {PLACEHOLDERS.price}. No payment is taken in this local build.
        </p>
      </Container>
    </>
  );
}
