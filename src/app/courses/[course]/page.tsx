import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, PlayCircle } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { demoVideoProvider } from '@/lib/video/provider';
import { Container } from '@/components/primitives/Container';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { courses, getCourse } from '@/lib/data/catalog';
import { getExam } from '@/lib/data/exams';

interface CoursePageProps {
  params: Promise<{ course: string }>;
}

export function generateStaticParams() {
  return courses.map((course) => ({ course: course.id }));
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { course: id } = await params;
  return { title: getCourse(id)?.title ?? 'Course' };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { course: id } = await params;
  const course = getCourse(id);
  if (!course) notFound();

  const lessons = await demoVideoProvider.listLessons(course.id);

  return (
    <>
      <PageHeader
        eyebrow={`Course · ${getExam(course.examId)?.shortName ?? course.examId}`}
        title={course.title}
        description={course.summary}
        crumbs={[{ label: 'Courses', href: '/courses' }, { label: course.title }]}
      />
      <Container className="py-14">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card glass>
            <CardTitle>Course contents</CardTitle>
            <CardDescription className="mt-3">
              Example lesson list from the local video provider interface.
            </CardDescription>
            <ul className="mt-6 space-y-3">
              {lessons.map((lesson) => (
                <li
                  key={lesson.id}
                  className="flex items-center gap-3 rounded-[var(--radius-control)] border border-border bg-bg-elev px-4 py-3"
                >
                  <PlayCircle size={18} aria-hidden="true" className="text-link" />
                  <span className="flex-1 text-small">{lesson.title}</span>
                  <span className="font-mono text-caption text-ink-muted">
                    {lesson.durationLabel}
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-caption mt-5 text-ink-muted">{demoVideoProvider.playerLabel}</p>
          </Card>

          <Card>
            <CardTitle>What is included</CardTitle>
            <ul className="mt-5 space-y-3">
              {course.includes.map((item) => (
                <li key={item} className="flex gap-2 text-small">
                  <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-success" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-h3 mt-8">{course.price}</p>
            <p className="text-caption mt-1 text-ink-muted">{course.duration}</p>
            <Button asChild className="mt-6">
              <Link href={`/checkout?plan=${course.examId === 'tg-eapcet' ? 'plus' : 'mentored'}`}>
                Choose a plan
              </Link>
            </Button>
          </Card>
        </div>
      </Container>
    </>
  );
}
