import Link from 'next/link';
import { ArrowRight, Check, Lock, Sparkles } from 'lucide-react';
import { PinnedSteps, type PinnedStep } from '@/components/PinnedSteps';
import { Reveal } from '@/components/Reveal';
import { StickyCTA } from '@/components/StickyCTA';
import { SubjectChip } from '@/components/SubjectChip';
import { Container } from '@/components/primitives/Container';
import { EmptyState } from '@/components/primitives/EmptyState';
import { Eyebrow } from '@/components/primitives/Eyebrow';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { courses, plans, roadmapSteps } from '@/lib/data/catalog';
import { exams } from '@/lib/data/exams';
import { PLACEHOLDERS } from '@/lib/data/site';
import { subjects } from '@/lib/data/subjects';

const steps: PinnedStep[] = [
  {
    number: '01',
    title: 'Pick a chapter',
    description: 'Start with one topic. No long setup, no unexplained score.',
  },
  {
    number: '02',
    title: 'Answer a few questions',
    description: 'Short checks show what you recalled, not what you highlighted.',
  },
  {
    number: '03',
    title: 'See what stayed',
    description: 'Your readiness view fills only from answers you actually gave.',
  },
];

const marqueeItems = [
  'TG EAPCET',
  'AP EAPCET',
  'JEE Main',
  'Physics',
  'Chemistry',
  'Mathematics',
  'English interface',
];

export default function HomePage() {
  return (
    <>
      <section className="aurora noise-overlay relative overflow-hidden">
        <Container className="relative z-10 pb-24 pt-16 md:pb-32 md:pt-24">
          <div className="grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Eyebrow>TG &amp; AP EAPCET · JEE Main</Eyebrow>
              <h1 className="text-hero mt-5 max-w-[17ch]">
                <span className="block">Everyone is studying.</span>
                <span className="block text-link">Few know if it&apos;s working.</span>
              </h1>
              <p className="text-body mt-6 max-w-[58ch] text-ink-muted">
                You have the videos and the notes. Lasa shows what has actually stayed, chapter by
                chapter, before exam day tells you the hard way.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="primary" size="lg">
                  <Link href="/tests">Check where I stand</Link>
                </Button>
                <Button asChild variant="ghost" size="lg">
                  <Link href="#how-it-works">See how it works</Link>
                </Button>
              </div>
              <p className="text-caption mt-6 text-ink-muted">
                English interface · No payment needed to try the demo
              </p>
            </div>

            <div
              id="sample-screen"
              className="glass aurora-arc rounded-[var(--radius-panel)] p-6 md:p-8"
            >
              <p className="text-caption uppercase tracking-[0.16em] text-ink-muted">
                Sample screen
              </p>
              <h2 className="text-h3 mt-2">Your readiness</h2>
              <p className="text-small mt-2 text-ink-muted">
                Empty on purpose. Scores appear only after real answers.
              </p>
              <ul className="mt-6 space-y-3">
                {subjects.map((subject) => (
                  <li
                    key={subject.id}
                    className="flex items-center justify-between gap-4 rounded-[var(--radius-control)] border border-border bg-bg-elev px-4 py-3 text-small"
                  >
                    <SubjectChip
                      label={`${subject.symbol} · ${subject.name}`}
                      tone={subject.tone}
                    />
                    <span className="font-mono text-ink-muted">—</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-[var(--radius-control)] border border-border bg-bg-sunken p-4">
                <p className="text-small text-ink">No data yet</p>
                <p className="text-caption mt-1 text-ink-muted">
                  Take one demo test to start this view.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <div className="marquee border-y border-border bg-bg-elev py-5" aria-label="Built for">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-8" aria-hidden={copy === 1}>
              {marqueeItems.map((item) => (
                <span key={item} className="marquee-item text-small font-medium text-ink-muted">
                  <Sparkles size={14} aria-hidden="true" className="text-accent" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section-space" aria-labelledby="manifesto-title">
        <Container>
          <Reveal>
            <Eyebrow>Why Lasa</Eyebrow>
            <h2 id="manifesto-title" className="text-section mt-3 max-w-[24ch]">
              Study time is not the same as readiness.
            </h2>
            <p className="text-body mt-6 max-w-[68ch] text-ink-muted">
              Most tools count hours, videos and pages. Lasa asks a narrower question: can you
              recall and use the idea today, without looking? The answer is shown plainly, chapter
              by chapter, and it never invents confidence you have not earned.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              ['No borrowed scores', 'Every number starts from an answer you gave.'],
              [
                'No invented authority',
                'Official exam details stay as placeholders until confirmed.',
              ],
              ['No guesswork', 'Weak chapters are visible before they become a problem.'],
            ].map(([title, body], index) => (
              <Reveal key={title} delay={index * 0.08}>
                <Card className="h-full">
                  <CardTitle>{title}</CardTitle>
                  <CardDescription className="mt-3">{body}</CardDescription>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-space border-y border-border" aria-labelledby="exam-tracks-title">
        <Container>
          <Reveal>
            <Eyebrow>Exam tracks</Eyebrow>
            <h2 id="exam-tracks-title" className="text-section mt-3">
              Start with your exam
            </h2>
            <p className="text-body mt-4 text-ink-muted">
              The method is the same. The practice path follows the exam you are preparing for.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {exams.map((exam, index) => (
              <Reveal key={exam.id} delay={index * 0.08}>
                <Link href={`/exams/${exam.id}`} className="block h-full no-underline">
                  <Card
                    glass
                    className="h-full transition-transform duration-200 hover:-translate-y-1"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-caption uppercase tracking-[0.14em] text-ink-muted">
                        {exam.region}
                      </p>
                      <ArrowRight size={18} aria-hidden="true" className="text-link" />
                    </div>
                    <CardTitle className="mt-5">{exam.shortName}</CardTitle>
                    <CardDescription className="mt-3">{exam.summary}</CardDescription>
                    <p className="text-caption mt-6 text-ink-muted">Exam year: {exam.year}</p>
                  </Card>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <div id="how-it-works" className="aurora border-b border-border">
        <Container>
          <PinnedSteps steps={steps} />
        </Container>
      </div>

      <section className="section-space" aria-labelledby="labs-title">
        <Container>
          <Reveal>
            <Eyebrow>Practice labs</Eyebrow>
            <h2 id="labs-title" className="text-section mt-3">
              One chapter at a time
            </h2>
            <p className="text-body mt-4 text-ink-muted">
              Sample questions with immediate explanations. Nothing here is taken from an official
              paper.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {subjects.map((subject, index) => (
              <Reveal key={subject.id} delay={index * 0.08}>
                <Link href={`/practice/${subject.id}`} className="block h-full no-underline">
                  <Card className="h-full">
                    <SubjectChip
                      label={`${subject.symbol} · ${subject.name}`}
                      tone={subject.tone}
                    />
                    <CardTitle className="mt-5">{subject.chapters.length} chapters</CardTitle>
                    <CardDescription className="mt-3">{subject.summary}</CardDescription>
                    <p className="text-small mt-6 text-link">Open practice lab →</p>
                  </Card>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section
        className="section-space border-y border-border bg-bg-elev"
        aria-labelledby="roadmap-title"
      >
        <Container>
          <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <Eyebrow>Roadmap</Eyebrow>
              <h2 id="roadmap-title" className="text-section mt-3">
                A loop you can repeat
              </h2>
              <p className="text-body mt-5 text-ink-muted">
                No mystery method. Baseline, practise, test, review — then do it again with better
                information.
              </p>
              <Button asChild variant="outline" className="mt-6">
                <Link href="/roadmap">See the full roadmap</Link>
              </Button>
            </Reveal>
            <ol className="m-0 grid list-none gap-3 p-0">
              {roadmapSteps.map((step, index) => (
                <Reveal
                  as="li"
                  key={step.phase}
                  delay={index * 0.06}
                  className="surface flex gap-5 p-5"
                >
                  <span className="font-mono text-small text-ink-muted">{step.phase}</span>
                  <div>
                    <h3 className="text-body font-medium">{step.title}</h3>
                    <p className="text-small mt-1 text-ink-muted">{step.description}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="section-space" aria-labelledby="courses-title">
        <Container>
          <Reveal>
            <Eyebrow>Courses</Eyebrow>
            <h2 id="courses-title" className="text-section mt-3">
              Structure, if you want it
            </h2>
            <p className="text-body mt-4 text-ink-muted">
              Prices and durations are placeholders until confirmed. The learning loop works without
              a paid plan.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {courses.map((course, index) => (
              <Reveal key={course.id} delay={index * 0.08}>
                <Link href={`/courses/${course.id}`} className="block h-full no-underline">
                  <Card className="h-full">
                    <p className="text-caption text-ink-muted">
                      {course.examId.replace('-', ' ').toUpperCase()}
                    </p>
                    <CardTitle className="mt-4">{course.title}</CardTitle>
                    <CardDescription className="mt-3">{course.summary}</CardDescription>
                    <p className="text-h3 mt-6">{course.price}</p>
                    <p className="text-caption mt-1 text-ink-muted">{course.duration}</p>
                  </Card>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section
        className="section-space border-y border-border"
        aria-labelledby="testimonials-title"
      >
        <Container>
          <Reveal>
            <Eyebrow>Stories</Eyebrow>
            <h2 id="testimonials-title" className="text-section mt-3">
              Verified stories come later
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[0, 1, 2].map((index) => (
              <div key={index} className="surface flex min-h-40 flex-col justify-between p-6">
                <Lock size={20} aria-hidden="true" className="text-ink-muted" />
                <div>
                  <p className="text-small text-ink">{PLACEHOLDERS.testimonial}</p>
                  <p className="text-caption mt-3 text-ink-muted">
                    Hidden until a real, consented story is available.
                  </p>
                </div>
              </div>
            ))}
          </div>
          <EmptyState
            className="mt-6"
            title="No testimonials are published in this build"
            description="Placeholders are shown as placeholders, never as real student stories."
            action={
              <Button asChild variant="outline">
                <Link href="/login">Sign in</Link>
              </Button>
            }
          />
        </Container>
      </section>

      <section className="aurora aurora-arc section-space" aria-labelledby="final-cta-title">
        <Container className="text-center">
          <Reveal>
            <h2 id="final-cta-title" className="text-section mx-auto max-w-[22ch]">
              Find out today, not in April.
            </h2>
            <p className="text-body mx-auto mt-5 max-w-[58ch] text-ink-muted">
              Take a short demo test. Your first readiness view takes a few minutes and shows only
              what you answered.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <Link href="/tests">Take a demo test</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/pricing">See plans</Link>
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-space" aria-labelledby="pricing-preview-title">
        <Container>
          <Reveal>
            <Eyebrow>Pricing</Eyebrow>
            <h2 id="pricing-preview-title" className="text-section mt-3">
              Honest numbers only
            </h2>
            <p className="text-body mt-4 text-ink-muted">
              Paid plan prices are pending confirmation and are shown as placeholders.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {plans.map((plan, index) => (
              <Reveal key={plan.id} delay={index * 0.08}>
                <Card className={`h-full ${plan.featured ? 'border-primary' : ''}`}>
                  <p className="text-small font-medium">{plan.name}</p>
                  <p className="text-h3 mt-4">{plan.price}</p>
                  <p className="text-small mt-2 text-ink-muted">{plan.summary}</p>
                  <ul className="mt-6 space-y-2 p-0">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-2 text-small">
                        <Check
                          size={16}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-success"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            ))}
          </div>
          <div className="mt-6">
            <Button asChild variant="ghost">
              <Link href="/faq">Read the FAQ</Link>
            </Button>
          </div>
        </Container>
      </section>

      <section className="border-t border-border py-12">
        <Container>
          <p className="text-caption text-ink-muted">
            Lasa Academy is not affiliated with NTA, TGCHE or APSCHE. Exam dates follow the official
            notification {PLACEHOLDERS.year}.
          </p>
        </Container>
      </section>

      <StickyCTA href="/tests" label="Check where I stand" />
    </>
  );
}
