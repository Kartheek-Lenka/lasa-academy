'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/primitives/Container';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/Toast';
import { saveProfile } from '@/lib/demo-store';
import { exams } from '@/lib/data/exams';

const inputClass =
  'mt-2 min-h-11 w-full rounded-[var(--radius-control)] border border-control-border bg-bg-elev px-4 text-small text-ink';

export function OnboardingForm() {
  const router = useRouter();
  const { data: session } = useSession();
  const { toast } = useToast();
  const [exam, setExam] = useState<string>(exams[0]?.id ?? 'tg-eapcet');
  const [classGrade, setClassGrade] = useState('12');
  const [dailyHours, setDailyHours] = useState(2);
  const [goal, setGoal] = useState('Build a reliable baseline');
  const [guardianConsent, setGuardianConsent] = useState(false);

  useEffect(() => {
    if (!session?.user) router.push('/login');
  }, [router, session]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveProfile({
      name: session?.user?.name ?? 'Student',
      email: session?.user?.email ?? 'student@example.com',
      exam,
      classGrade,
      dailyHours,
      goal,
      guardianConsent,
    });
    toast('Profile saved on this device.', 'success');
    router.push('/dashboard');
  }

  return (
    <Container className="py-12">
      <Breadcrumbs items={[{ label: 'Onboarding' }]} />
      <h1 className="text-hero mt-8">Set your starting point</h1>
      <p className="text-body mt-4 text-ink-muted">
        This information stays in your browser in the local demo. It shapes which practice path is
        shown first.
      </p>

      <form onSubmit={handleSubmit} className="surface mt-8 max-w-2xl space-y-5 p-6 md:p-8">
        <div>
          <label htmlFor="exam" className="text-small font-medium">
            Exam
          </label>
          <select
            id="exam"
            value={exam}
            onChange={(event) => setExam(event.target.value)}
            className={inputClass}
          >
            {exams.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="classGrade" className="text-small font-medium">
              Class
            </label>
            <select
              id="classGrade"
              value={classGrade}
              onChange={(event) => setClassGrade(event.target.value)}
              className={inputClass}
            >
              <option value="11">Class 11</option>
              <option value="12">Class 12</option>
              <option value="repeat">Repeat / dropper</option>
            </select>
          </div>
          <div>
            <label htmlFor="hours" className="text-small font-medium">
              Study hours per day
            </label>
            <input
              id="hours"
              type="number"
              min={0}
              max={16}
              value={dailyHours}
              onChange={(event) => setDailyHours(Number(event.target.value))}
              className={inputClass}
            />
          </div>
        </div>
        <div>
          <label htmlFor="goal" className="text-small font-medium">
            What do you want from Lasa?
          </label>
          <input
            id="goal"
            value={goal}
            onChange={(event) => setGoal(event.target.value)}
            className={inputClass}
          />
        </div>
        <label className="flex items-start gap-3 text-small">
          <input
            type="checkbox"
            checked={guardianConsent}
            onChange={(event) => setGuardianConsent(event.target.checked)}
            className="mt-1 min-h-5 min-w-5"
          />
          <span>
            I am under 18 and a parent or guardian has agreed to this demo storing preferences on
            this device.
          </span>
        </label>
        <Button type="submit">Save and continue</Button>
      </form>
    </Container>
  );
}
