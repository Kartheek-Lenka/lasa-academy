import { z } from 'zod';

const profileSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  exam: z.string().min(1),
  classGrade: z.string().min(1),
  dailyHours: z.number().min(0).max(16),
  goal: z.string().min(1),
  guardianConsent: z.boolean(),
});

const attemptSchema = z.object({
  id: z.string(),
  testId: z.string(),
  answers: z.record(z.string(), z.number().int().min(0).max(3)),
  score: z.number().int().min(0),
  total: z.number().int().min(0),
  secondsTaken: z.number().int().min(0),
  submittedAt: z.string(),
});

const orderSchema = z.object({
  id: z.string(),
  planId: z.string(),
  amountLabel: z.string(),
  createdAt: z.string(),
  status: z.literal('demo-complete'),
});

const practiceSchema = z.object({
  id: z.string(),
  subjectId: z.string(),
  chapterId: z.string(),
  questionId: z.string(),
  correct: z.boolean(),
  completedAt: z.string(),
});

export type DemoProfile = z.infer<typeof profileSchema>;
export type DemoAttempt = z.infer<typeof attemptSchema>;
export type DemoOrder = z.infer<typeof orderSchema>;
export type DemoPracticeEvent = z.infer<typeof practiceSchema>;

function read<T>(key: string, schema: z.ZodType<T>): T[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = z.array(schema).safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : [];
  } catch {
    return [];
  }
}

function write<T>(key: string, value: T[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function loadProfile(): DemoProfile | null {
  const items = read('lasa.profile', profileSchema);
  return items[0] ?? null;
}

export function saveProfile(profile: DemoProfile): void {
  write('lasa.profile', [profile]);
}

export function loadAttempts(): DemoAttempt[] {
  return read('lasa.attempts', attemptSchema).sort((a, b) =>
    b.submittedAt.localeCompare(a.submittedAt),
  );
}

export function saveAttempt(attempt: DemoAttempt): void {
  write('lasa.attempts', [attempt, ...loadAttempts()]);
}

export function loadOrders(): DemoOrder[] {
  return read('lasa.orders', orderSchema);
}

export function saveOrder(order: DemoOrder): void {
  write('lasa.orders', [order, ...loadOrders()]);
}

export function loadPracticeEvents(): DemoPracticeEvent[] {
  return read('lasa.practice', practiceSchema).sort((a, b) =>
    b.completedAt.localeCompare(a.completedAt),
  );
}

export function savePracticeEvent(event: DemoPracticeEvent): void {
  write('lasa.practice', [event, ...loadPracticeEvents()]);
}

export function clearDemoData(): void {
  if (typeof window === 'undefined') return;
  ['lasa.profile', 'lasa.attempts', 'lasa.orders', 'lasa.practice'].forEach((key) =>
    window.localStorage.removeItem(key),
  );
}
